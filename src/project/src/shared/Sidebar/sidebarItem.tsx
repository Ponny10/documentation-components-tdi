import { useState } from 'react';

import { useSelector } from 'react-redux';

import { Svg } from 'components/Svg';
import type { _SidebarItemProps } from 'models/components/sidebar';
import type { RootState } from 'store/index';

export const SidebarItem = (
    props: _SidebarItemProps & {
        parentPath?: string;
        searchExpandedPaths: Set<string>;
    },
) => {
    const {
        path,
        label,
        svg,
        href,
        onClick,
        active = false,
        collapsed = false,
        subItems = [],
        currentActiveKey,
        parentPath = '',
        searchExpandedPaths,
    } = props;

    const fullPath = parentPath ? `${parentPath}/${path}` : path;
    const hasSubItems = subItems.length > 0;
    const [expanded, setExpanded] = useState<boolean | null>(null);
    const { activeTab } = useSelector((state: RootState) => state.dashboard.tabs);

    const isChildActive = hasSubItems && activeTab.startsWith(fullPath + '/');
    const isActive = active || isChildActive;
    const isExpanded = (expanded ?? isChildActive) || searchExpandedPaths.has(fullPath);

    const [previousActiveTab, setPreviousActiveTab] = useState(activeTab);
    if (previousActiveTab !== activeTab) {
        setPreviousActiveTab(activeTab);
        if (isChildActive) setExpanded(true);
    }
    const handleExpandClick = (e: React.MouseEvent) => {
        e.stopPropagation();
        e.preventDefault();
        setExpanded(!isExpanded);
    };

    return (
        <div className="w-full group">
            {href ? (
                <a
                    href={href}
                    aria-label={label}
                    aria-expanded={hasSubItems ? isExpanded && !collapsed : undefined}
                    aria-current={isActive && !hasSubItems ? 'page' : undefined}
                    onClick={(e) => {
                        if (hasSubItems) {
                            handleExpandClick(e);
                        } else {
                            onClick?.({
                                path: fullPath,
                                label: label,
                                svg: svg ?? 'house',
                                subItems: subItems,
                            });
                        }
                    }}
                    className={`
                        flex items-center justify-between text-sm font-medium
                        transition-all duration-300 ease-out w-full relative overflow-hidden
                        backdrop-blur-sm border border-transparent
                        ${
                            isActive
                                ? 'bg-gradient-to-r from-base-200/80 to-base-100/60 text-base-900 shadow-lg shadow-base-900/10 border-base-300/50 transform scale-105 backdrop-blur-md'
                                : 'text-base-600 hover:bg-gradient-to-r hover:from-base-150/70 hover:to-base-100/50 hover:text-base-800 hover:shadow-md hover:scale-102 hover:border-base-200/30 hover:backdrop-blur-sm'
                        }
                    `}
                    style={{ minHeight: 40 }} // asegura suficiente altura para el icono
                >
                    <div
                        className="flex items-center gap-3 truncate relative z-10"
                        style={{ minWidth: 0 }}>
                        <div
                            className={`transition-all duration-300 flex-shrink-0 ${isActive ? 'text-base-700 scale-110' : 'text-base-500 group-hover:text-base-600 group-hover:scale-105'}`}
                            style={{
                                minWidth: 24,
                                minHeight: 24,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                            }}>
                            <Svg name={svg ?? 'house'} tooltip={label} size={20} />
                        </div>

                        {!collapsed && (
                            <span
                                className={`truncate transition-all duration-300 ${isActive ? ' tracking-wide' : 'group-hover:font-medium'}`}>
                                {label}
                            </span>
                        )}
                    </div>

                    {hasSubItems && !collapsed && (
                        <span
                            className={`ml-auto text-xs transition-all duration-300 ${isExpanded ? 'rotate-180' : 'rotate-0'} ${isActive ? 'text-base-700' : 'text-base-500 group-hover:text-base-600'}`}>
                            <Svg size={16} name="chevron_down" />
                        </span>
                    )}

                    {isActive && (
                        <div className="absolute inset-0 bg-gradient-to-r from-base-400/5 to-transparent  animate-pulse" />
                    )}
                </a>
            ) : (
                <button
                    type="button"
                    aria-label={label}
                    aria-expanded={hasSubItems ? isExpanded && !collapsed : undefined}
                    aria-current={isActive && !hasSubItems ? 'page' : undefined}
                    onClick={(e) => {
                        if (hasSubItems) {
                            handleExpandClick(e);
                        } else {
                            onClick?.({
                                path: fullPath,
                                label: label,
                                svg: svg ?? 'house',
                                subItems: subItems,
                            });
                        }
                    }}
                    className={`
                        flex items-center justify-between text-sm font-medium
                        transition-all duration-300 ease-out w-full relative overflow-hidden
                        backdrop-blur-sm border border-transparent
                        ${
                            isActive
                                ? 'bg-gradient-to-r from-base-200/80 to-base-100/60 text-base-900 shadow-lg shadow-base-900/10 border-base-300/50 transform scale-105 backdrop-blur-md'
                                : 'text-base-600 hover:bg-gradient-to-r hover:from-base-150/70 hover:to-base-100/50 hover:text-base-800 hover:shadow-md hover:scale-102 hover:border-base-200/30 hover:backdrop-blur-sm'
                        }
                    `}
                    style={{ minHeight: 40 }} // asegura suficiente altura para el icono
                >
                    <div
                        className="flex items-center gap-3 truncate relative z-10"
                        style={{ minWidth: 0 }}>
                        <div
                            className={`transition-all duration-300 flex-shrink-0 ${isActive ? 'text-base-700 scale-110' : 'text-base-500 group-hover:text-base-600 group-hover:scale-105'}`}
                            style={{
                                minWidth: 24,
                                minHeight: 24,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                            }}>
                            <Svg name={svg ?? 'house'} tooltip={label} size={20} />
                        </div>

                        {!collapsed && (
                            <span
                                className={`truncate transition-all duration-300 ${isActive ? ' tracking-wide' : 'group-hover:font-medium'}`}>
                                {label}
                            </span>
                        )}
                    </div>

                    {hasSubItems && !collapsed && (
                        <span
                            className={`ml-auto text-xs transition-all duration-300 ${isExpanded ? 'rotate-180' : 'rotate-0'} ${isActive ? 'text-base-700' : 'text-base-500 group-hover:text-base-600'}`}>
                            <Svg size={16} name="chevron_down" />
                        </span>
                    )}

                    {isActive && (
                        <div className="absolute inset-0 bg-gradient-to-r from-base-400/5 to-transparent  animate-pulse" />
                    )}
                </button>
            )}

            {hasSubItems && (
                <div
                    className={`ml-8 mt-2 flex-col space-y-1.5 relative ${isExpanded && !collapsed ? 'flex' : 'hidden'}`}>
                    <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-base-300/50 to-transparent" />
                    {subItems.map((sub) => (
                        <SidebarItem
                            key={sub.path}
                            {...sub}
                            onClick={onClick}
                            collapsed={collapsed}
                            parentPath={fullPath}
                            currentActiveKey={currentActiveKey}
                            searchExpandedPaths={searchExpandedPaths}
                            active={`${fullPath}/${sub.path}` === activeTab}
                        />
                    ))}
                </div>
            )}
        </div>
    );
};
