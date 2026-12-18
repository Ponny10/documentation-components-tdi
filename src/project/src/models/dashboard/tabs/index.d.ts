type _Tab = {
    children?: _Tab[];
    label: string;
    params?: unknown;
    path: string;
    svg?: _typeSvg;
};

type _TabsState = {
    activeChild: string | undefined;
    activeTab: string;
    refreshKeyByPath: Record<string, number>;
    tabs: _Tab[];
};
type _TabRoute = {
    children?: TabRoute[];
    component?: FC;
    label: string;
    path: string;
};
