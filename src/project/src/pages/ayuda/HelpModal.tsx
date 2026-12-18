import { useEffect, useMemo, useState } from 'react';

import Modal from 'components/Modal';
import { Svg } from 'components/Svg';
import { Text } from 'components/Text';
import type { _SidebarItemProps } from 'models/components/sidebar';
import { TabRoutes } from 'src/router/tabRoutes';
import { getFallbackHelpTopic, HELP_TOPICS, type HelpTopic } from './helpContent';

type _HelpModalProps = {
    activePath?: string;
    isOpen: boolean;
    menus: _SidebarItemProps[];
    onClose: () => void;
};

type _HelpOption = HelpTopic & {
    sourceLabel: string;
};

type _RouteHelpSource = {
    children?: _RouteHelpSource[];
    label: string;
    path: string;
};

const normalizePath = (path?: string) =>
    (path ?? '')
        .replace(/^\/+|\/+$/g, '')
        .replace(/\/+/g, '/')
        .toLowerCase();

const combinePath = (parentPath: string, itemPath: string) => {
    if (!parentPath || itemPath.includes('/')) return itemPath;
    return `${parentPath}/${itemPath}`;
};

const flattenMenus = (items: _SidebarItemProps[], parentPath = ''): _SidebarItemProps[] => {
    return items.flatMap((item) => {
        const path = combinePath(parentPath, item.path);
        const current = { ...item, path };
        const children = item.subItems?.length ? flattenMenus(item.subItems, path) : [];
        return [current, ...children];
    });
};

const flattenTabRoutes = (routes: _RouteHelpSource[]): _RouteHelpSource[] => {
    return routes.flatMap((route) => [
        route,
        ...(route.children?.length ? flattenTabRoutes(route.children) : []),
    ]);
};

const findActiveHelpPath = (activePath: string, options: _HelpOption[]) => {
    const normalizedActivePath = normalizePath(activePath);

    return options
        .map((option) => normalizePath(option.path))
        .filter((path) => normalizedActivePath === path || normalizedActivePath.startsWith(path))
        .sort((left, right) => right.length - left.length)[0];
};

const buildHelpOptions = (menus: _SidebarItemProps[]): _HelpOption[] => {
    const flattenedMenus = flattenMenus(menus);
    const topicByPath = new Map(HELP_TOPICS.map((topic) => [normalizePath(topic.path), topic]));
    const optionByPath = new Map<string, _HelpOption>();

    flattenedMenus.forEach((item) => {
        const normalizedPath = normalizePath(item.path);
        if (!normalizedPath) return;

        const tabRoute = TabRoutes[item.path] ?? TabRoutes[normalizedPath];
        const label = item.label || tabRoute?.label || normalizedPath;
        const topic = topicByPath.get(normalizedPath) ?? getFallbackHelpTopic(item.path, label);

        optionByPath.set(normalizedPath, {
            ...topic,
            path: item.path,
            sourceLabel: label,
        });
    });

    HELP_TOPICS.forEach((topic) => {
        const normalizedPath = normalizePath(topic.path);
        if (!optionByPath.has(normalizedPath)) {
            optionByPath.set(normalizedPath, {
                ...topic,
                sourceLabel: topic.title,
            });
        }
    });

    flattenTabRoutes(Object.values(TabRoutes) as _RouteHelpSource[]).forEach((route) => {
        const normalizedPath = normalizePath(route.path);
        if (!normalizedPath || optionByPath.has(normalizedPath)) return;

        const topic = getFallbackHelpTopic(route.path, route.label);
        optionByPath.set(normalizedPath, {
            ...topic,
            sourceLabel: route.label,
        });
    });

    return Array.from(optionByPath.values()).sort((left, right) => {
        const categoryCompare = left.category.localeCompare(right.category);
        if (categoryCompare !== 0) return categoryCompare;
        return left.title.localeCompare(right.title);
    });
};

export const HelpModal = ({ activePath, isOpen, menus, onClose }: _HelpModalProps) => {
    const [search, setSearch] = useState('');
    const [selectedPath, setSelectedPath] = useState('');

    const options = useMemo(() => buildHelpOptions(menus), [menus]);

    useEffect(() => {
        if (!isOpen || !options.length) return;

        const activeHelpPath = findActiveHelpPath(activePath ?? '', options);
        setSelectedPath(activeHelpPath ?? normalizePath(options[0].path));
        setSearch('');
    }, [activePath, isOpen, options]);

    const filteredOptions = useMemo(() => {
        const normalizedSearch = search.trim().toLowerCase();
        if (!normalizedSearch) return options;

        return options.filter((option) => {
            const content = `${option.title} ${option.category} ${option.description} ${option.sourceLabel}`;
            return content.toLowerCase().includes(normalizedSearch);
        });
    }, [options, search]);

    const selectedTopic =
        options.find((option) => normalizePath(option.path) === selectedPath) ?? options[0];

    const groupedOptions = filteredOptions.reduce<Record<string, _HelpOption[]>>((acc, option) => {
        acc[option.category] = acc[option.category] ?? [];
        acc[option.category].push(option);
        return acc;
    }, {});

    return (
        <Modal
            isFullRender
            isOpen={isOpen}
            onClose={onClose}
            sizeHeightModal={680}
            sizeWidthModal={1120}>
            <div className="flex flex-col h-full text-base-700">
                <div className="text-center border-b border-base-200 pb-3">
                    <Text text="Ayuda del sistema" className="text-2xl font-bold" />
                    <Text
                        text="Seleccione una vista o funcionalidad para consultar su descripcion."
                        className="text-sm text-base-500 mt-1"
                    />
                </div>

                <div className="grid grid-cols-[360px_1fr] gap-4 min-h-0 flex-1 pt-4">
                    <aside className="flex flex-col min-h-0 border border-base-200 rounded bg-base-50/40">
                        <div className="p-3 border-b border-base-200">
                            <label className="text-sm font-semibold text-base-700">
                                Buscar ayuda
                            </label>
                            <input
                                className="w-full mt-1 rounded border border-gray-300 px-3 py-2 text-sm outline-none focus:border-base-600"
                                onChange={(event) => setSearch(event.target.value)}
                                placeholder="Buscar por vista o modulo"
                                value={search}
                            />
                        </div>

                        <div className="flex-1 overflow-y-auto p-2">
                            {Object.entries(groupedOptions).map(([category, categoryOptions]) => (
                                <div className="mb-3" key={category}>
                                    <Text
                                        custom
                                        text={category}
                                        className="px-2 py-1 text-xs font-bold uppercase tracking-wide text-base-500"
                                    />
                                    <div className="space-y-1">
                                        {categoryOptions.map((option) => {
                                            const normalizedPath = normalizePath(option.path);
                                            const isSelected = normalizedPath === selectedPath;

                                            return (
                                                <button
                                                    className={`w-full rounded px-3 py-2 text-left text-sm transition-all ${
                                                        isSelected
                                                            ? 'bg-base-200 text-base-800 shadow-sm font-semibold'
                                                            : 'hover:bg-base-100 text-base-600'
                                                    }`}
                                                    key={option.path}
                                                    onClick={() => setSelectedPath(normalizedPath)}
                                                    type="button">
                                                    {option.title}
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>
                            ))}

                            {!filteredOptions.length && (
                                <div className="flex flex-col items-center justify-center py-10 text-base-500">
                                    <Svg name="search" size={28} />
                                    <Text text="Sin resultados" className="mt-2" />
                                </div>
                            )}
                        </div>
                    </aside>

                    <section className="min-h-0 overflow-y-auto rounded border border-base-200 p-5">
                        {selectedTopic && (
                            <>
                                <div className="flex items-start justify-between gap-4">
                                    <div>
                                        <Text
                                            text={selectedTopic.title}
                                            className="text-2xl font-bold text-base-700"
                                        />
                                        <Text
                                            text={selectedTopic.category}
                                            className="text-sm font-semibold text-base-500 mt-1"
                                        />
                                    </div>
                                    <span className="rounded-full bg-base-100 px-3 py-1 text-xs font-semibold text-base-600">
                                        {selectedTopic.path}
                                    </span>
                                </div>

                                <p className="mt-5 text-base leading-7 text-base-700">
                                    {selectedTopic.description}
                                </p>

                                <div className="mt-6 rounded border border-base-200 bg-base-50/40 p-4">
                                    <Text
                                        text="Que puede hacer aqui"
                                        className="text-lg font-bold text-base-700 mb-3"
                                    />
                                    <ul className="space-y-3">
                                        {selectedTopic.features.map((feature) => (
                                            <li
                                                className="flex items-start gap-3 text-sm leading-6 text-base-700"
                                                key={feature}>
                                                <span className="mt-1 flex h-4 w-4 items-center justify-center rounded-full bg-base-600 text-white text-[10px]">
                                                    ✓
                                                </span>
                                                <span>{feature}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="mt-5 rounded border border-base-200 p-4 text-sm text-base-600">
                                    <Text
                                        custom
                                        text="Sugerencia"
                                        className="font-bold text-base-700"
                                    />
                                    <p className="mt-1">
                                        Si una opcion aparece deshabilitada o no se visualiza,
                                        revise el estatus del registro y los permisos del usuario.
                                    </p>
                                </div>
                            </>
                        )}
                    </section>
                </div>
            </div>
        </Modal>
    );
};
