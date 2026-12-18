import { useState, useRef, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { actions } from 'store/slices';
import { SidebarItem } from './sidebarItem';
import { TabRoutes } from 'src/router/tabRoutes';
import { Image } from 'components/Image';
import { Input } from 'components/Input';
import { Svg } from 'components/Svg';
import { Text } from 'components/Text';
import type { RootState } from 'src/store';
import type { _SidebarItemProps, _SidebarProps } from 'models/components/sidebar';

type _SidebarFilterResult = {
    items: _SidebarItemProps[];
    expandedPaths: Set<string>;
};

const normalizeMenuText = (value: string) =>
    value
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLocaleLowerCase();

const countMenuMatches = (items: _SidebarItemProps[], query: string): number =>
    items.reduce((count, item) => {
        const ownMatch = normalizeMenuText(item.label).includes(query) ? 1 : 0;
        return count + ownMatch + countMenuMatches(item.subItems ?? [], query);
    }, 0);

const filterMenuItems = (
    items: _SidebarItemProps[],
    query: string,
    parentPath = '',
): _SidebarFilterResult => {
    const expandedPaths = new Set<string>();
    const filteredItems = items.flatMap((item) => {
        const fullPath = parentPath ? `${parentPath}/${item.path}` : item.path;
        const children = item.subItems ?? [];

        if (normalizeMenuText(item.label).includes(query)) {
            return [item];
        }

        if (children.length === 0) return [];

        const filteredChildren = filterMenuItems(children, query, fullPath);
        filteredChildren.expandedPaths.forEach((path) => expandedPaths.add(path));
        if (filteredChildren.items.length === 0) return [];

        expandedPaths.add(fullPath);
        return [{ ...item, subItems: filteredChildren.items }];
    });

    return { items: filteredItems, expandedPaths };
};

const SidebarHeader = ({ collapsed }: { collapsed: boolean }) => {
    return (
        <div
            className={`flex items-center transition-all duration-300 ${collapsed ? 'w-10' : 'w-60'}`}>
            {!collapsed ? (
                <Image
                    src="/assets/logoCIBank.png"
                    className="w-40 h-12 rounded-sm object-contain"
                    alt="CIBANK-WEB"
                />
            ) : (
                <Image
                    src="/assets/logoCIBank.min.png"
                    className="w-7 h-7 rounded-sm object-contain"
                    alt="CIBANK-WEB"
                />
            )}
        </div>
    );
};

const SidebarNav = ({
    items,
    activeTab,
    activeKey,
    collapsed,
    handleClick,
    searchExpandedPaths,
}: {
    items: _SidebarItemProps[];
    activeTab: string;
    activeKey: string;
    collapsed: boolean;
    handleClick: (item: _SidebarItemProps) => void;
    searchExpandedPaths: Set<string>;
}) => {
    return (
        <nav className="flex flex-col" aria-label="Menú principal">
            {items.map((item) => (
                <SidebarItem
                    key={item.path}
                    {...item}
                    active={activeTab === item.path}
                    collapsed={collapsed}
                    currentActiveKey={activeKey}
                    searchExpandedPaths={searchExpandedPaths}
                    svg={item.svg ?? 'house'}
                    onClick={handleClick}
                />
            ))}
        </nav>
    );
};

export const Sidebar = (props: _SidebarProps) => {
    const { items, activeKey, className = '', onOpenHelp, setActive } = props;
    const [collapsed, setCollapsed] = useState(true);
    const sidebarRef = useRef<HTMLElement>(null);
    const collapseTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
    const [menuSearch, setMenuSearch] = useState('');

    const { activeTab } = useSelector((state: RootState) => state.dashboard.tabs);

    const dispatch = useDispatch();

    const normalizedSearch = normalizeMenuText(menuSearch.trim());
    const filteredMenu = normalizedSearch
        ? filterMenuItems(items, normalizedSearch)
        : { items, expandedPaths: new Set<string>() };
    const matchCount = normalizedSearch ? countMenuMatches(items, normalizedSearch) : 0;

    const handleClick = (item: _SidebarItemProps) => {
        if (collapseTimeout.current) clearTimeout(collapseTimeout.current);
        collapseTimeout.current = null;
        setCollapsed(true);
        setActive?.(item.path);
        const tabData = TabRoutes[item.path];

        dispatch(
            actions.dashboard.tabs.addTab({
                path: item.path,
                label: item.label,
                svg: item.svg,
                children: tabData?.children
                    ? tabData.children.map((child, idx) => {
                          const { component, ...serializableChild } = child;
                          void component;
                          return {
                              ...serializableChild,
                              key: `${serializableChild.label || serializableChild.path || 'tab'}-${idx}`,
                          };
                      })
                    : [],
            }),
        );

        dispatch(actions.dashboard.tabs.setActiveTab(item.path));
    };

    const handleMouseEnter = () => {
        if (collapseTimeout.current) clearTimeout(collapseTimeout.current);
        // Expandir después de 600ms
        collapseTimeout.current = setTimeout(() => {
            setCollapsed(false);
        }, 600);
    };

    const handleMouseLeave = () => {
        // Si sale antes de expandirse, cancelar
        if (collapseTimeout.current) clearTimeout(collapseTimeout.current);
        collapseTimeout.current = setTimeout(() => {
            if (!sidebarRef.current?.contains(document.activeElement)) setCollapsed(true);
        }, 20);
    };

    useEffect(
        () => () => {
            if (collapseTimeout.current) clearTimeout(collapseTimeout.current);
        },
        [],
    );

    return (
        <>
            <aside
                ref={sidebarRef}
                onFocusCapture={() => {
                    if (collapseTimeout.current) clearTimeout(collapseTimeout.current);
                    setCollapsed(false);
                }}
                onBlurCapture={(event) => {
                    if (
                        !event.currentTarget.contains(event.relatedTarget as Node | null) &&
                        !event.currentTarget.matches(':hover')
                    ) {
                        handleMouseLeave();
                    }
                }}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                className={`
            h-screen bg-base-50 shadow-lg
            ${collapsed ? 'w-11' : 'w-auto'} transition-all duration-300
            flex flex-col px-1 py-0.5
            top-0 left-0
            ${className}
            `}>
                <SidebarHeader collapsed={collapsed} />
                <div className="flex-1 overflow-y-auto overflow-x-hidden mb-2">
                    <div hidden={collapsed} className="sticky top-0 z-10 bg-base-50">
                        <Input
                            aria-label="Buscar en el menú"
                            leftIcon={<Svg name="search" size={16} className="ml-2" />}
                            onChange={(event) => setMenuSearch(event.target.value)}
                            placeholder="Buscar en el menú"
                            type="search"
                            value={menuSearch}
                        />
                        {normalizedSearch && (
                            <p className="mt-1 px-1 text-xs text-base-500" role="status">
                                {matchCount === 0
                                    ? 'No se encontraron coincidencias'
                                    : `${matchCount} coincidencia${matchCount === 1 ? '' : 's'}`}
                            </p>
                        )}
                    </div>
                    <SidebarNav
                        items={filteredMenu.items}
                        activeTab={activeTab}
                        activeKey={activeKey ?? ''}
                        collapsed={collapsed}
                        handleClick={handleClick}
                        searchExpandedPaths={filteredMenu.expandedPaths}
                    />
                </div>
                <div className="sticky bottom-0 bg-base-50 mt-auto flex flex-col">
                    {onOpenHelp && (
                        <button
                            className={`flex items-center rounded px-2 py-2 mb-1 text-base-700 transition-all cursor-pointer hover:bg-base-200 hover:text-base-600 ${
                                collapsed ? 'justify-center' : 'justify-start'
                            }`}
                            onClick={onOpenHelp}
                            aria-label="Ayuda"
                            title={collapsed ? 'Ayuda' : undefined}
                            type="button">
                            <Svg name="circle_question_mark" tooltip="Ayuda" size={20} />
                            <Text
                                custom
                                text="Ayuda"
                                className={`ml-2 font-semibold text-sm whitespace-nowrap transition-all duration-300 ease-out
                                ${
                                    collapsed
                                        ? 'opacity-0 -translate-x-2 max-w-0 overflow-hidden'
                                        : 'opacity-100 translate-x-0 max-w-xs delay-50'
                                }
                                `}
                            />
                        </button>
                    )}
                </div>
            </aside>
        </>
    );
};
