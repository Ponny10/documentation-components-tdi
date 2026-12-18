import { useState, useRef, useEffect } from 'react';

import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import { Svg } from 'components/Svg';
import { Text } from 'components/Text';
import Button from 'components/Button';
import type { AppDispatch } from 'store/index';

function useContextMenu() {
    const [contextMenu, setContextMenu] = useState<{
        x: number;
        y: number;
        visible: boolean;
    } | null>(null);
    const returnFocusRef = useRef<HTMLElement | null>(null);
    const menuRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClick = (e: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
                setContextMenu(null);
            }
        };
        const handleEscape = (event: KeyboardEvent) => {
            if (event.key !== 'Escape') return;
            event.preventDefault();
            event.stopPropagation();
            setContextMenu(null);
            returnFocusRef.current?.focus();
        };
        if (contextMenu?.visible) {
            menuRef.current?.querySelector('button')?.focus();
            document.addEventListener('keydown', handleEscape);
            document.addEventListener('mousedown', handleClick);
        }
        return () => {
            document.removeEventListener('mousedown', handleClick);
            document.removeEventListener('keydown', handleEscape);
        };
    }, [contextMenu]);

    const openMenu = (e: React.MouseEvent) => {
        e.preventDefault();
        returnFocusRef.current = e.currentTarget as HTMLElement;
        setContextMenu({ x: e.clientX, y: e.clientY, visible: true });
    };

    const closeMenu = () => setContextMenu(null);

    return { contextMenu, menuRef, openMenu, closeMenu };
}

function useDragAndDrop(tabs: _Tab[], dispatch: AppDispatch) {
    const [draggedTabPath, setDraggedTabPath] = useState<string | null>(null);
    const sourceIndex = tabs.findIndex((tab) => tab.path === draggedTabPath);
    const draggedTabIndex = sourceIndex < 0 ? null : sourceIndex;
    const [dragOverTabIndex, setDragOverTabIndex] = useState<number | null>(null);

    const handleDragStart = (index: number) => setDraggedTabPath(tabs[index]?.path ?? null);
    const handleDragOver = (index: number) => setDragOverTabIndex(index);

    const handleDrop = (index: number) => {
        if (draggedTabIndex === null || draggedTabIndex === index || !tabs[index]) {
            setDraggedTabPath(null);
            setDragOverTabIndex(null);
            return;
        }
        const newTabs = [...tabs];
        const [removed] = newTabs.splice(draggedTabIndex, 1);
        newTabs.splice(index, 0, removed);
        dispatch(actions.dashboard.tabs.setTabsOrder(newTabs.map((tab) => tab.path)));
        setDraggedTabPath(null);
        setDragOverTabIndex(null);
    };

    const resetDrag = () => {
        setDraggedTabPath(null);
        setDragOverTabIndex(null);
    };

    return {
        draggedTabIndex,
        dragOverTabIndex,
        handleDragStart,
        handleDragOver,
        handleDrop,
        resetDrag,
    };
}

function isCondensedActiveTab(tab: _Tab, tabs: _Tab[], activeTab?: string) {
    return tabs.length >= 17 && tab.path === activeTab;
}

function showCloseIcon(tab: _Tab, tabs: _Tab[], activeTab?: string) {
    if (tabs.length > 14) {
        return tab.path === activeTab && tab.path !== 'inicio';
    }
    return tab.path !== 'inicio';
}

type _TabItemProps = {
    activeTab?: string;
    dragHandlers: ReturnType<typeof useDragAndDrop>;
    draggedTabIndex: number | null;
    dragOverTabIndex: number | null;
    dispatch: AppDispatch;
    idx: number;
    onContextMenu: (event: React.MouseEvent) => void;
    tab: _Tab;
    tabs: _Tab[];
};

function TabItem({
    tab,
    idx,
    tabs,
    activeTab,
    draggedTabIndex,
    dragOverTabIndex,
    dispatch,
    dragHandlers,
    onContextMenu,
}: _TabItemProps) {
    const tabWidthClass =
        tabs.length > 6 ? 'flex-1 min-w-0' : idx < 6 ? 'min-w-[120px] flex-none' : 'flex-1 min-w-0';

    return (
        <div
            className={[
                'flex items-center px-2 py-1.5 cursor-pointer truncate whitespace-nowrap overflow-hidden transition-all duration-300 ease-out relative group backdrop-blur-sm border-r border-base-200/30',
                tabWidthClass,
                draggedTabIndex === idx || dragOverTabIndex === idx
                    ? 'opacity-50 scale-95 blur-sm'
                    : 'opacity-100 scale-100',
                tab.path === activeTab
                    ? 'bg-gradient-to-b from-base-50/90 to-base-100/80 text-base-700 rounded-t-sm shadow-lg shadow-base-900/10 transform translate-y-0 z-2'
                    : 'bg-gradient-to-b from-base-150/70 to-base-200/60 text-base-700 rounded-t-sm border-l border-r border-t border-base-300/30 transform translate-y-1',
                tab.path !== activeTab &&
                    'hover:bg-gradient-to-b hover:from-base-100/80 hover:to-base-150/70 hover:text-base-700 hover:shadow-md hover:transform hover:translate-y-0 hover:scale-105 transition-all duration-300',
            ]
                .filter(Boolean)
                .join(' ')}
            draggable
            onMouseDown={(e) => {
                if (e.button === 1 && tab.path !== 'inicio') {
                    e.preventDefault();
                    dispatch(actions.dashboard.tabs.closeTab(tab.path));
                }
            }}
            onDragStart={() => dragHandlers.handleDragStart(idx)}
            onDragOver={(e) => {
                e.preventDefault();
                dragHandlers.handleDragOver(idx);
            }}
            onDrop={() => dragHandlers.handleDrop(idx)}
            onDragEnd={dragHandlers.resetDrag}
            onClick={() => dispatch(actions.dashboard.tabs.setActiveTab(tab.path))}
            onFocus={(event) => {
                if (event.target === event.currentTarget)
                    dispatch(actions.dashboard.tabs.setActiveTab(tab.path));
            }}
            onKeyDown={(event) => {
                if (event.target !== event.currentTarget) return;
                const elements = Array.from(
                    event.currentTarget.parentElement?.querySelectorAll<HTMLElement>(
                        '[role="tab"]',
                    ) ?? [],
                );
                let target: HTMLElement | undefined;
                if (event.key === 'ArrowRight') target = elements[(idx + 1) % elements.length];
                if (event.key === 'ArrowLeft')
                    target = elements[(idx - 1 + elements.length) % elements.length];
                if (event.key === 'Home') target = elements[0];
                if (event.key === 'End') target = elements.at(-1);
                if (target) {
                    event.preventDefault();
                    target.focus();
                } else if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    dispatch(actions.dashboard.tabs.setActiveTab(tab.path));
                } else if (event.key === 'Delete' && tab.path !== 'inicio') {
                    event.preventDefault();
                    (elements[idx + 1] ?? elements[idx - 1])?.focus();
                    dispatch(actions.dashboard.tabs.closeTab(tab.path));
                }
            }}
            onContextMenu={onContextMenu}
            role="tab"
            tabIndex={
                tab.path === activeTab ||
                (!tabs.some((item) => item.path === activeTab) && idx === 0)
                    ? 0
                    : -1
            }
            aria-label={tab.label}
            aria-selected={tab.path === activeTab}
            title={tab.label}>
            {!isCondensedActiveTab(tab, tabs, activeTab) && (
                <div className="flex flex-1 items-center gap-1 overflow-hidden">
                    <Svg name={tab.svg ?? 'house'} size={20} />
                    <Text custom text={tab.label} className="text-sm font-medium" />
                </div>
            )}
            {tab.path !== 'inicio' && showCloseIcon(tab, tabs, activeTab) && (
                <Svg
                    name="x"
                    size={20}
                    tooltip={`Cerrar pestaña ${tab.label}`}
                    className="text-base-400 hover:text-base-700 transition-colors duration-200"
                    onMouseDown={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                    }}
                    onClick={(e) => {
                        e.stopPropagation();
                        dispatch(actions.dashboard.tabs.closeTab(tab.path));
                    }}
                />
            )}
        </div>
    );
}

type _ContextMenuProps = {
    contextMenu: {
        x: number;
        y: number;
        visible: boolean;
    } | null;
    menuRef: React.RefObject<HTMLDivElement | null>;
    onCloseAllTabs: () => void;
};

function ContextMenu({ contextMenu, menuRef, onCloseAllTabs }: _ContextMenuProps) {
    if (!contextMenu?.visible) return null;
    return (
        <div
            ref={menuRef}
            className="fixed z-1000 min-w-180px animate-fade-in bg-base-100 border border-base-300 rounded-box shadow-lg"
            style={{
                top: contextMenu.y,
                left: contextMenu.x > window.innerWidth / 2 ? undefined : contextMenu.x,
                right:
                    contextMenu.x > window.innerWidth / 2
                        ? window.innerWidth - contextMenu.x
                        : undefined,
            }}>
            <Button
                onClick={onCloseAllTabs}
                svgName="x"
                svgSize={20}
                text="Cerrar todas las pestañas"
                typeButton="outline"
            />
        </div>
    );
}

type _TabsProps = {
    activeTab?: string;
    children?: React.ReactNode;
    tabs: _Tab[];
};

export const Tabs = ({ activeTab, children, tabs }: _TabsProps) => {
    const dispatch = useDispatch<AppDispatch>();

    const contextMenuState = useContextMenu();
    const dragHandlers = useDragAndDrop(tabs, dispatch);

    const handleCloseAllTabs = () => {
        dispatch(actions.dashboard.tabs.closeAllTabs());
        contextMenuState.closeMenu();
    };

    return (
        <div className="border-b border-base-300 relative shadow-sm bg-base-100 max-w-full items-center ">
            <div className="flex flex-1 justify-between min-w-0">
                <div className="flex min-w-0" role="tablist" aria-label="Pestañas abiertas">
                    {tabs.map((tab, idx) => (
                        <TabItem
                            key={tab.path}
                            tab={tab}
                            idx={idx}
                            tabs={tabs}
                            activeTab={activeTab}
                            draggedTabIndex={dragHandlers.draggedTabIndex}
                            dragOverTabIndex={dragHandlers.dragOverTabIndex}
                            dispatch={dispatch}
                            dragHandlers={dragHandlers}
                            onContextMenu={contextMenuState.openMenu}
                        />
                    ))}
                </div>
                <div className="flex shrink-0 gap-2 border-l-2 border-base-400 px-2">
                    {children}
                </div>
            </div>
            <ContextMenu
                contextMenu={contextMenuState.contextMenu}
                menuRef={contextMenuState.menuRef}
                onCloseAllTabs={handleCloseAllTabs}
            />
        </div>
    );
};
