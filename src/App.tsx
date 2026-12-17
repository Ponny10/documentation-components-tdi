import { useEffect, useState } from 'react';

import { Link, NavLink, Outlet } from 'react-router-dom';
import { ChevronDown, Moon, PanelLeftClose, PanelLeftOpen, Sun } from 'lucide-react';

import { navigationRoutes } from './routes/navigationRoutes';

export const App = () => {
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [, ...pageRoutes] = navigationRoutes;
    const componentRoutes = pageRoutes.filter(({ path }) => path.startsWith('/components/'));
    const primaryRoutes = pageRoutes.filter(({ path }) => !path.startsWith('/components'));
    const [componentsOpen, setComponentsOpen] = useState(() =>
        window.location.pathname.startsWith('/components'),
    );
    const normalizedQuery = searchQuery
        .trim()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLocaleLowerCase();
    const filteredComponentRoutes = [...componentRoutes]
        .filter(({ label }) =>
            label
                .normalize('NFD')
                .replace(/[\u0300-\u036f]/g, '')
                .toLocaleLowerCase()
                .includes(normalizedQuery),
        )
        .sort((a, b) => a.label.localeCompare(b.label));
    const [theme, setTheme] = useState<'light' | 'dark'>(() => {
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'light' || savedTheme === 'dark') return savedTheme;
        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    });

    useEffect(() => {
        document.documentElement.classList.toggle('dark', theme === 'dark');
        localStorage.setItem('theme', theme);
    }, [theme]);

    return (
        <div className="min-h-screen bg-white text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
            <aside
                id="documentation-sidebar"
                className={`${sidebarOpen ? 'block' : 'hidden'} border-b border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900 md:fixed md:inset-y-0 md:left-0 md:w-64 md:border-b-0 md:border-r`}>
                <Link to="/" className="mb-6 flex items-center gap-3 font-semibold">
                    <span className="grid size-9 place-items-center rounded-lg bg-gradient-to-r from-blue-700 via-white to-red-600 text-xs font-bold text-slate-900 ring-1 ring-slate-200">
                        TDI
                    </span>
                    <span>
                        Documentación
                        <span className="block text-xs font-normal text-slate-500">
                            v0.0.5 alpha
                        </span>
                    </span>
                </Link>

                <label className="mb-6 block">
                    <span className="sr-only">Search the docs</span>
                    <input
                        type="search"
                        value={searchQuery}
                        onChange={(event) => {
                            const query = event.target.value;
                            setSearchQuery(query);
                            if (query.trim()) setComponentsOpen(true);
                        }}
                        aria-label="Buscar componente"
                        placeholder="Buscar componente..."
                        className="w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm outline-none placeholder:text-slate-400 focus:border-slate-400 dark:border-slate-700 dark:bg-slate-950"
                    />
                </label>

                <nav aria-label="Documentation">
                    {primaryRoutes.map(({ label, path }) => (
                        <NavLink
                            key={path}
                            to={path}
                            end={path === '/'}
                            className={({ isActive }) =>
                                `mb-1 block rounded-md px-2 py-1.5 text-sm transition-colors ${
                                    isActive
                                        ? 'bg-slate-200 font-medium text-slate-950 dark:bg-slate-800 dark:text-white'
                                        : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                                }`
                            }>
                            {label}
                        </NavLink>
                    ))}
                    <div>
                        <button
                            type="button"
                            onClick={() => setComponentsOpen((open) => !open)}
                            aria-expanded={componentsOpen}
                            aria-controls="component-links"
                            className="mb-1 flex w-full items-center rounded-md px-2 py-1.5 text-left text-sm text-slate-600 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-slate-500 dark:text-slate-300 dark:hover:bg-slate-800">
                            <span className="flex-1">Componentes</span>
                            <ChevronDown
                                aria-hidden="true"
                                size={16}
                                className={`text-slate-500 transition-transform ${componentsOpen ? 'rotate-180' : ''}`}
                            />
                        </button>
                        {componentsOpen && (
                            <div
                                id="component-links"
                                className="ml-3 border-l border-slate-200 pl-3 dark:border-slate-700">
                                <NavLink
                                    to="/components"
                                    end
                                    className={({ isActive }) =>
                                        `mb-1 block rounded-md px-2 py-1.5 text-sm transition-colors ${
                                            isActive
                                                ? 'bg-slate-200 font-medium text-slate-950 dark:bg-slate-800 dark:text-white'
                                                : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                                        }`
                                    }>
                                    Todos los componentes
                                </NavLink>
                                {filteredComponentRoutes.map(({ label, path }) => (
                                    <NavLink
                                        key={path}
                                        to={path}
                                        className={({ isActive }) =>
                                            `mb-1 block rounded-md px-2 py-1.5 text-sm transition-colors ${
                                                isActive
                                                    ? 'bg-slate-200 font-medium text-slate-950 dark:bg-slate-800 dark:text-white'
                                                    : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                                            }`
                                        }>
                                        {label}
                                    </NavLink>
                                ))}
                                {normalizedQuery && filteredComponentRoutes.length === 0 && (
                                    <p
                                        className="px-2 py-1.5 text-sm text-slate-500 dark:text-slate-400"
                                        role="status">
                                        No se encontraron componentes.
                                    </p>
                                )}
                            </div>
                        )}
                    </div>
                </nav>
            </aside>

            <main
                className={`px-6 py-12 md:px-12 ${sidebarOpen ? 'mx-auto md:ml-64' : 'max-w-none'}`}>
                <button
                    type="button"
                    onClick={() => setSidebarOpen((open) => !open)}
                    aria-label={sidebarOpen ? 'Hide sidebar' : 'Show sidebar'}
                    aria-expanded={sidebarOpen}
                    aria-controls="documentation-sidebar"
                    className="mb-8 rounded-md p-2 text-slate-600 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-500 dark:text-slate-300 dark:hover:bg-slate-800">
                    {sidebarOpen ? (
                        <PanelLeftClose aria-hidden="true" size={18} />
                    ) : (
                        <PanelLeftOpen aria-hidden="true" size={18} />
                    )}
                </button>
                <button
                    type="button"
                    onClick={() => setTheme((current) => (current === 'dark' ? 'light' : 'dark'))}
                    aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
                    className="mb-8 ml-2 rounded-md p-2 text-slate-600 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-500 dark:text-slate-300 dark:hover:bg-slate-800">
                    {theme === 'dark' ? (
                        <Sun aria-hidden="true" size={18} />
                    ) : (
                        <Moon aria-hidden="true" size={18} />
                    )}
                </button>
                <Outlet />
            </main>
        </div>
    );
};
