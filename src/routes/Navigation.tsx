import { Suspense } from 'react';

import { BrowserRouter, Route, Routes } from 'react-router-dom';

import { navigationRoutes } from './navigationRoutes';

export const Navigation = () => {
    const [layoutRoute, ...pageRoutes] = navigationRoutes;
    const Layout = layoutRoute.Element;

    return (
        <BrowserRouter>
            <Suspense fallback={<p>Cargando documentación…</p>}>
                <Routes>
                    <Route element={<Layout />}>
                        {pageRoutes.map(({ path, Element: Page }) =>
                            path === '/' ? (
                                <Route key={path} index element={<Page />} />
                            ) : (
                                <Route key={path} path={path} element={<Page />} />
                            ),
                        )}
                    </Route>
                </Routes>
            </Suspense>
        </BrowserRouter>
    );
};
