import { Suspense, useLayoutEffect } from 'react';

import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';

import { navigationRoutes } from './navigationRoutes';

const ScrollToTop = () => {
    const { pathname } = useLocation();

    useLayoutEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);

    return null;
};

export const Navigation = () => {
    const [layoutRoute, ...pageRoutes] = navigationRoutes;
    const Layout = layoutRoute.Element;

    return (
        <BrowserRouter>
            <ScrollToTop />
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
