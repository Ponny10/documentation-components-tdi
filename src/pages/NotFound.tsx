import { Link } from 'react-router-dom';

export const NotFound = () => (
    <section className="space-y-4">
        <h1 className="text-3xl font-bold tracking-tight">Page not found</h1>
        <p className="text-slate-600 dark:text-slate-300">The documentation page you requested does not exist.</p>
        <Link className="text-blue-700 underline dark:text-blue-400" to="/">Return to Introduction</Link>
    </section>
);
