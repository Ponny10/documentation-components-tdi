import { Suspense, useMemo, useState, type FC } from 'react';

import { useSelector, useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import { matchPath } from 'src/utils/matchPath';
import { TabRoutes } from 'router/tabRoutes';
import type { RootState } from 'store/index';

export function TabContainer() {
    const dispatch = useDispatch();
    const {
        tabs: tabsObj,
        activeTab,
        activeChild,
        refreshKeyByPath = {},
    } = useSelector((state: RootState) => state.dashboard.tabs);

    type TabType = {
        path: string;
        label: string;
        children?: Array<{ path: string; label: string }>;
    };

    const tabs: TabType[] = Array.isArray(tabsObj) ? tabsObj : Object.values(tabsObj);

    const getTabMatch = (path: string): { component?: FC; params?: Record<string, string> } => {
        for (const tab of Object.values(TabRoutes)) {
            const { match, params } = matchPath(tab.path, path);
            if (match) return { component: tab.component, params };
        }
        return {};
    };

    const getChildMatch = (path: string): { component?: FC; params?: Record<string, string> } => {
        for (const tab of Object.values(TabRoutes)) {
            if (tab.children) {
                for (const child of tab.children) {
                    const { match, params } = matchPath(child.path, path);
                    if (match) return { component: child.component, params };
                }
            }
        }
        return {};
    };

    const activeTabObj = tabs.find((tab) => tab.path === activeTab);

    const tabComponents = useMemo(() => {
        return tabs.map((tab) => {
            const { component: TabComp, params } = getTabMatch(tab.path);
            return { tab, TabComp, params };
        });
    }, [tabs]);

    const childComponents = useMemo(() => {
        return tabs.flatMap((tab) =>
            (tab.children ?? []).map((child) => {
                const { component: ChildComp, params } = getChildMatch(child.path);
                return { parentPath: tab.path, child, ChildComp, params };
            }),
        );
    }, [tabs]);

    const [visitedChildren, setVisitedChildren] = useState<Set<string>>(
        () => new Set(activeChild ? [activeChild] : []),
    );

    if (activeChild && !visitedChildren.has(activeChild)) {
        setVisitedChildren((previous) => new Set(previous).add(activeChild));
    }

    return (
        <section className="h-full flex flex-col overflow-hidden" aria-label="Tab Container">
            {/* Sub-tabs */}
            {activeTabObj?.children && activeTabObj.children.length > 0 && (
                <nav className="flex border-b border-gray-200" aria-label="Sub-tabs">
                    {activeTabObj.children.map((child) => (
                        <button
                            key={child.path}
                            onClick={() => {
                                dispatch(actions.dashboard.tabs.setActiveTab(activeTabObj.path));
                                dispatch(actions.dashboard.tabs.setActiveChild(child.path));
                            }}
                            className={`px-2 py-1 text-[9.5px] transition-colors ${
                                child.path === activeChild
                                    ? 'border-b-2 border-base-400 text-base-900 font-medium bg-base-50'
                                    : 'text-base-600 hover:text-base-500'
                            }`}
                            type="button"
                            aria-current={child.path === activeChild ? 'page' : undefined}
                            aria-label={`Abrir sub-pestaña ${child.label}`}>
                            {child.label}
                        </button>
                    ))}
                </nav>
            )}

            <main className="relative flex-1 overflow-hidden p-2">
                {/* Render tabs abiertos */}
                {tabComponents.map(({ tab, TabComp, params }) => {
                    const isActiveTab = tab.path === activeTab && (!tab.children || !activeChild);
                    return (
                        <section
                            key={`${tab.path}-${refreshKeyByPath[tab.path] ?? 0}`}
                            data-tab-view-path={tab.path}
                            className={`relative w-full h-full ${isActiveTab ? 'block' : 'hidden'}`}
                            aria-hidden={!isActiveTab}
                            aria-label={`Contenido de la pestaña ${tab.label}`}>
                            <Suspense fallback={<div className="p-4">Cargando vista...</div>}>
                                {TabComp && <TabComp {...params} />}
                            </Suspense>
                        </section>
                    );
                })}

                {/* Render subtabs ya visitados */}
                {childComponents.map(({ parentPath, child, ChildComp, params }) => {
                    if (!visitedChildren.has(child.path)) return null;
                    const isActiveChild = parentPath === activeTab && child.path === activeChild;
                    return (
                        <section
                            key={`${parentPath}:${child.path}-${refreshKeyByPath[child.path] ?? 0}`}
                            data-tab-view-path={child.path}
                            className={`relative w-full h-full ${isActiveChild ? 'block' : 'hidden'}`}
                            aria-hidden={!isActiveChild}
                            aria-label={`Contenido de la sub-pestaña ${child.label}`}>
                            <Suspense fallback={<div className="p-4">Cargando vista...</div>}>
                                {ChildComp && <ChildComp {...params} />}
                            </Suspense>
                        </section>
                    );
                })}

                {/* Fallback */}
                {!activeTab && !activeChild && (
                    <div className="text-base-400 p-4" aria-live="polite">
                        No hay componente para esta pestaña
                    </div>
                )}
            </main>
        </section>
    );
}
