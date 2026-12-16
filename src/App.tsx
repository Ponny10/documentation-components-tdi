import { useEffect, useState } from 'react';
import { Moon, PanelLeftClose, PanelLeftOpen, Sun } from 'lucide-react';
import { Link, NavLink, Outlet } from 'react-router-dom';

const navigation = [
    { label: 'Introduction', to: '/' },
    { label: 'Getting Started', to: '/getting-started' },
    { label: 'Components', to: '/components' },
    { label: 'API Reference', to: '/api-reference' },
];

export const App = () => {
    const [sidebarOpen, setSidebarOpen] = useState(true);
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
                    <span className="grid size-9 place-items-center rounded-lg bg-slate-900 text-white dark:bg-white dark:text-slate-900">
                        D
                    </span>
                    <span>
                        Docs<span className="block text-xs font-normal text-slate-500">v1.0.0</span>
                    </span>
                </Link>

                <label className="mb-6 block">
                    <span className="sr-only">Search the docs</span>
                    <input
                        type="search"
                        placeholder="Buscar componente..."
                        className="w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm outline-none placeholder:text-slate-400 focus:border-slate-400 dark:border-slate-700 dark:bg-slate-950"
                    />
                </label>

                <nav aria-label="Documentation">
                    {navigation.map(({ label, to }) => (
                        <NavLink
                            key={to}
                            to={to}
                            end={to === '/'}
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
                </nav>
            </aside>

            <main
                className={`px-6 py-12 md:px-12 ${sidebarOpen ? 'mx-auto max-w-3xl md:ml-64' : 'max-w-none'}`}>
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
