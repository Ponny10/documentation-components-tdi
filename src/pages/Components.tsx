import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

import { navigationRoutes, type _RouteDefinition } from '@/routes/navigationRoutes';

const componentItems: _RouteDefinition[] = navigationRoutes.filter((nav) =>
    nav.path.includes('/components/'),
);

export const Components = () => (
    <article className="max-w-5xl">
        <p className="mb-3 text-sm font-medium text-slate-500 dark:text-slate-400">Biblioteca</p>
        <h1 className="mb-3 text-3xl font-bold tracking-tight md:text-4xl">Componentes</h1>
        <p className="mb-10 text-slate-600 dark:text-slate-300">
            Explora los componentes disponibles.
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
            {[...componentItems]
                .sort((a, b) => a.label.localeCompare(b.label))
                .map(({ label, path }) => (
                    <Link
                        key={path}
                        to={path}
                        className="group flex items-center gap-4 rounded-xl border border-slate-200 p-5 transition-colors hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-500 dark:border-slate-800 dark:hover:border-slate-600 dark:hover:bg-slate-900">
                        <span className="flex-1 font-semibold">{label}</span>
                        <ArrowRight
                            aria-hidden="true"
                            size={18}
                            className="text-slate-400 transition-transform group-hover:translate-x-1"
                        />
                    </Link>
                ))}
        </div>
    </article>
);
