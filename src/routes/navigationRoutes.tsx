import { lazy, type ComponentType, type LazyExoticComponent } from 'react';

type _RouteDefinition = {
    label: string;
    path: string;
    Element: LazyExoticComponent<ComponentType>;
};

const App = lazy(() => import('../App').then(({ App }) => ({ default: App })));
const Components = lazy(() =>
    import('../pages/Components').then(({ Components }) => ({ default: Components })),
);
const GettingStarted = lazy(() =>
    import('../pages/GettingStarted').then(({ GettingStarted }) => ({ default: GettingStarted })),
);
const Introduction = lazy(() =>
    import('../pages/Introduction').then(({ Introduction }) => ({ default: Introduction })),
);
const NotFound = lazy(() =>
    import('../pages/NotFound').then(({ NotFound }) => ({ default: NotFound })),
);

export const navigationRoutes: _RouteDefinition[] = [
    { label: '', path: '', Element: App },
    { label: 'Introducción', path: '/', Element: Introduction },
    { label: 'Getting Started', path: '/getting-started', Element: GettingStarted },
    { label: 'Components', path: '/components', Element: Components },
    { label: 'Components', path: '*', Element: NotFound },
];
