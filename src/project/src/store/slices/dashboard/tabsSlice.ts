import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { logActions } from 'store/slices/auth/logSlice';

const DASHBOARD_HOME_PATH = 'inicio';
const DASHBOARD_DEFAULT_CHILD_PATH = 'inicio/ingresos';
const DASHBOARD_ACTIVE_CHILD_STORAGE_KEY = 'dashboard.activeChild';

const DASHBOARD_CHILDREN = [
    {
        label: 'Dashboard',
        path: 'inicio/dashboard',
    },
    {
        label: 'Ingresos',
        path: 'inicio/ingresos',
    },
    {
        label: 'Solicitud',
        path: 'inicio/solicitud',
    },
    {
        label: 'Ingresos Externos',
        path: 'inicio/ingresosExternos',
    },
];

const isDashboardChild = (path?: string) =>
    !!path && DASHBOARD_CHILDREN.some((child) => child.path === path);

const persistDashboardActiveChild = (path?: string) => {
    if (!isDashboardChild(path) || typeof window === 'undefined') return;

    window.localStorage.setItem(DASHBOARD_ACTIVE_CHILD_STORAGE_KEY, path ?? '');
};

const getDashboardActiveChild = (currentPath?: string) => {
    if (isDashboardChild(currentPath)) return currentPath;

    if (typeof window === 'undefined') return DASHBOARD_DEFAULT_CHILD_PATH;

    const storedPath = window.localStorage.getItem(DASHBOARD_ACTIVE_CHILD_STORAGE_KEY);
    return isDashboardChild(storedPath ?? undefined) ? storedPath! : DASHBOARD_DEFAULT_CHILD_PATH;
};

const activateTab = (state: _TabsState, path: string) => {
    const tab = state.tabs.find((item) => item.path === path);

    if (tab) {
        state.activeTab = path;

        if (tab.children && tab.children.length > 0) {
            state.activeChild =
                tab.path === DASHBOARD_HOME_PATH
                    ? getDashboardActiveChild(state.activeChild)
                    : tab.children[0].path;
            persistDashboardActiveChild(state.activeChild);
            return state.activeChild;
        }

        state.activeChild = undefined;
        return path;
    }

    const parentTab = state.tabs.find((item) =>
        item.children?.some((child) => child.path === path),
    );

    if (parentTab) {
        state.activeTab = parentTab.path;
        state.activeChild = path;
        persistDashboardActiveChild(path);
        return path;
    }

    return undefined;
};

const refreshTabPath = (state: _TabsState, path: string) => {
    state.refreshKeyByPath[path] = (state.refreshKeyByPath[path] ?? 0) + 1;
};

const initialState: _TabsState = {
    tabs: [
        {
            path: DASHBOARD_HOME_PATH,
            label: 'Inicio',
            svg: 'house',
            children: DASHBOARD_CHILDREN,
        },
    ],
    activeTab: DASHBOARD_HOME_PATH,
    activeChild: getDashboardActiveChild(),
    refreshKeyByPath: {},
};

const resetTabs = (state: _TabsState) => {
    state.tabs = [
        {
            path: DASHBOARD_HOME_PATH,
            label: 'Inicio',
            svg: initialState.tabs[0].svg,
            children: initialState.tabs[0].children,
        },
    ];
    state.activeTab = DASHBOARD_HOME_PATH;
    state.activeChild = getDashboardActiveChild();
    state.refreshKeyByPath = {};
};

export const tabsSlice = createSlice({
    name: 'tabs',
    initialState,
    reducers: {
        addTab: (state, action: PayloadAction<_Tab>) => {
            const path = action.payload.path;

            const tabExists = state.tabs.some((tab) => tab.path === path);
            if (!tabExists) {
                const parentTab = state.tabs.find((tab) =>
                    tab.children?.some((child) => child.path === path),
                );

                if (parentTab) {
                    state.activeTab = parentTab.path;
                    state.activeChild = path;
                    persistDashboardActiveChild(path);
                } else {
                    const newTab = {
                        ...action.payload,
                        svg: action.payload.svg ?? state.tabs[0].svg,
                    };
                    state.tabs.push(newTab as _Tab);
                    state.activeTab = path;

                    if (
                        'children' in newTab &&
                        Array.isArray(newTab.children) &&
                        newTab.children.length > 0
                    ) {
                        state.activeChild =
                            newTab.path === DASHBOARD_HOME_PATH
                                ? getDashboardActiveChild(state.activeChild)
                                : newTab.children[0].path;
                        persistDashboardActiveChild(state.activeChild);
                    } else {
                        state.activeChild = undefined;
                    }
                }
            } else {
                state.activeTab = path;

                const tab = state.tabs.find((t) => t.path === path)!;

                if (
                    action.payload.params &&
                    JSON.stringify(tab.params) !== JSON.stringify(action.payload.params)
                ) {
                    tab.label = action.payload.label;
                    tab.params = action.payload.params;
                    refreshTabPath(state, path);
                }

                if (tab.children && tab.children.length > 0) {
                    state.activeChild =
                        tab.path === DASHBOARD_HOME_PATH
                            ? getDashboardActiveChild(state.activeChild)
                            : tab.children[0].path;
                    persistDashboardActiveChild(state.activeChild);
                } else {
                    state.activeChild = undefined;
                }
            }
        },
        clearTabParams: (state, { payload }: PayloadAction<string>) => {
            const tab = state.tabs.find(({ path }) => path === payload);
            if (tab) delete tab.params;
        },
        setActiveChild: (state, action: PayloadAction<string>) => {
            state.activeChild = action.payload;
            persistDashboardActiveChild(action.payload);
        },
        setActiveTab: (state, action: PayloadAction<string>) => {
            activateTab(state, action.payload);
        },
        closeTab: (state, action: PayloadAction<string>) => {
            const path = action.payload;
            if (path === 'inicio') return;

            const idx = state.tabs.findIndex((t) => t.path === path);
            if (idx > -1) {
                state.tabs.splice(idx, 1);
                delete state.refreshKeyByPath[path];
                if (state.activeTab === path) {
                    const newActiveTab = state.tabs[Math.max(0, idx - 1)];
                    if (newActiveTab) {
                        state.activeTab = newActiveTab.path;
                        if (newActiveTab.children && newActiveTab.children.length > 0) {
                            state.activeChild =
                                newActiveTab.path === DASHBOARD_HOME_PATH
                                    ? getDashboardActiveChild(state.activeChild)
                                    : newActiveTab.children[0].path;
                            persistDashboardActiveChild(state.activeChild);
                        } else {
                            state.activeChild = undefined;
                        }
                    }
                }
            }
        },
        closeAllTabs: resetTabs,
        setTabsOrder: (state, action: PayloadAction<string[]>) => {
            const order = action.payload;
            state.tabs = order
                .map((path) => state.tabs.find((tab) => tab.path === path))
                .filter((tab): tab is _Tab => !!tab);
        },
    },
    extraReducers: (builder) => {
        builder.addCase(logActions.resetSession, resetTabs);
    },
});

export const tabsActions = tabsSlice.actions;
