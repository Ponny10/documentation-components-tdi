import {
    ArrowLeft,
    ArrowRight,
    AlertCircle,
    Check,
    Clipboard,
    ClipboardCheck,
    KeyRound,
    PackageCheck,
    Terminal,
} from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';

const CodePreview = ({ label, children }: { label: string; children: string }) => {
    const [copied, setCopied] = useState(false);

    const copyCode = async () => {
        await navigator.clipboard.writeText(children);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="overflow-hidden rounded-md border border-slate-300 bg-white dark:border-slate-700 dark:bg-[#0d1117]">
            <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-3 py-2.5 dark:border-slate-700 dark:bg-[#161b22]">
                <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                    {label}
                </span>
                <button
                    type="button"
                    onClick={copyCode}
                    aria-label={copied ? 'Código copiado' : 'Copiar código'}
                    className="rounded-md p-1.5 text-slate-600 hover:bg-slate-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 dark:text-slate-300 dark:hover:bg-slate-700">
                    {copied ? (
                        <ClipboardCheck aria-hidden="true" size={16} />
                    ) : (
                        <Clipboard aria-hidden="true" size={16} />
                    )}
                </button>
            </div>
            <pre className="m-0 overflow-x-auto bg-slate-50 p-4 text-sm leading-7 text-slate-800 dark:bg-[#0d1117] dark:text-[#e6edf3]">
                <code>{children}</code>
            </pre>
        </div>
    );
};

export const GettingStarted = () => (
    <article>
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
            Configuración
        </p>
        <h1 className="mb-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-white md:text-4xl">
            Primeros pasos
        </h1>
        <p className="mb-8 text-lg leading-8 text-slate-700 dark:text-slate-300">
            Prepare su entorno para acceder a la librería interna e integrarla a sus proyectos.
            Primero solicite acceso; después clone el repositorio e instale sus dependencias.
        </p>

        <aside className="mb-8 rounded-xl border border-indigo-200 bg-indigo-50 p-4 text-sm leading-6 text-indigo-950 dark:border-indigo-900 dark:bg-indigo-950/40 dark:text-indigo-200">
            <p className="flex gap-2">
                <AlertCircle aria-hidden="true" className="mt-1 shrink-0" size={16} />
                <span>
                    Estas instrucciones son únicamente para quienes contribuirán al desarrollo de la
                    librería. Si solo desea utilizarla en su proyecto, puede saltarse esta guía e ir
                    a la vista de{' '}
                    <Link
                        to="/instalation"
                        className="font-semibold underline underline-offset-2 hover:text-indigo-700 dark:hover:text-white">
                        instalación
                    </Link>
                    .
                </span>
            </p>
        </aside>

        <section aria-labelledby="repository-access" className="mb-8">
            <div className="mb-3 flex items-center gap-3">
                <span className="grid size-9 place-items-center rounded-lg bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                    <KeyRound aria-hidden="true" size={18} />
                </span>
                <h2
                    id="repository-access"
                    className="text-xl font-semibold text-slate-900 dark:text-white">
                    1. Solicite acceso al repositorio
                </h2>
            </div>
            <p className="mb-4 leading-7 text-slate-700 dark:text-slate-300">
                Solicite al administrador de Bitbucket permisos para consultar el repositorio de la
                librería. Cuando se confirme su acceso, podrá clonarlo.
            </p>
            <aside className="rounded-xl border border-indigo-200 bg-indigo-50 p-4 text-sm leading-6 text-indigo-950 dark:border-indigo-900 dark:bg-indigo-950/40 dark:text-indigo-200">
                <p className="flex gap-2">
                    <Check aria-hidden="true" className="mt-1 shrink-0" size={16} />
                    <span>
                        Tenga a mano la URL del repositorio y confirme que su cuenta tenga los
                        permisos necesarios antes de continuar.
                    </span>
                </p>
            </aside>
        </section>

        <section aria-labelledby="clone-repository" className="mb-8">
            <div className="mb-3 flex items-center gap-3">
                <span className="grid size-9 place-items-center rounded-lg bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                    <Terminal aria-hidden="true" size={18} />
                </span>
                <h2
                    id="clone-repository"
                    className="text-xl font-semibold text-slate-900 dark:text-white">
                    2. Clona el repositorio
                </h2>
            </div>
            <p className="mb-4 leading-7 text-slate-700 dark:text-slate-300">
                Abra una terminal en la carpeta donde guardará el código y ejecute estos comandos:
            </p>
            <CodePreview label="Terminal · clonar la librería">
                {
                    'git clone https://bitbucket.com/repositorio-a-clonar.git\ncd repositorio-a-clonar'
                }
            </CodePreview>
        </section>

        <section aria-labelledby="install-dependencies" className="mb-8">
            <div className="mb-3 flex items-center gap-3">
                <span className="grid size-9 place-items-center rounded-lg bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                    <Terminal aria-hidden="true" size={18} />
                </span>
                <h2
                    id="install-dependencies"
                    className="text-xl font-semibold text-slate-900 dark:text-white">
                    3. Instala las dependencias
                </h2>
            </div>
            <p className="mb-4 leading-7 text-slate-700 dark:text-slate-300">
                Ya dentro del repositorio, instale los paquetes declarados por el proyecto. npm
                creará la carpeta{' '}
                <code className="rounded bg-slate-100 px-1.5 py-0.5 text-sm text-slate-900 dark:bg-slate-800 dark:text-slate-100">
                    node_modules
                </code>{' '}
                en su copia local.
            </p>
            <CodePreview label="Terminal · instalar dependencias">npm install</CodePreview>
        </section>

        <section aria-labelledby="verify-package" className="mb-8">
            <div className="mb-3 flex items-center gap-3">
                <span className="grid size-9 place-items-center rounded-lg bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                    <Check aria-hidden="true" size={18} />
                </span>
                <h2
                    id="verify-package"
                    className="text-xl font-semibold text-slate-900 dark:text-white">
                    4. Verifique compilación y tipado
                </h2>
            </div>
            <p className="mb-4 leading-7 text-slate-700 dark:text-slate-300">
                Ejecute los comandos desde la carpeta del repositorio para revisar los tipos y
                confirmar que la librería compile correctamente:
            </p>
            <CodePreview label="Terminal · validación del paquete">
                {'npm run check\nnpm run build'}
            </CodePreview>
            <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-400">
                El script{' '}
                <code className="rounded bg-slate-100 px-1.5 py-0.5 text-slate-900 dark:bg-slate-800 dark:text-slate-100">
                    check
                </code>{' '}
                debe estar definido en los scripts del{' '}
                <code className="rounded bg-slate-100 px-1.5 py-0.5 text-slate-900 dark:bg-slate-800 dark:text-slate-100">
                    package.json
                </code>{' '}
                de la librería.
            </p>
        </section>

        <section aria-labelledby="pack-library" className="mb-8">
            <div className="mb-3 flex items-center gap-3">
                <span className="grid size-9 place-items-center rounded-lg bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                    <PackageCheck aria-hidden="true" size={18} />
                </span>
                <h2
                    id="pack-library"
                    className="text-xl font-semibold text-slate-900 dark:text-white">
                    5. Genere un paquete local (opcional)
                </h2>
            </div>
            <p className="mb-4 leading-7 text-slate-700 dark:text-slate-300">
                Para probar localmente los cambios realizados, genere un paquete comprimido con la
                versión actual de la librería:
            </p>
            <CodePreview label="Terminal · empaquetar la librería">npm pack</CodePreview>
            <p className="my-4 leading-7 text-slate-700 dark:text-slate-300">
                npm creará un archivo{' '}
                <code className="rounded bg-slate-100 px-1.5 py-0.5 text-sm text-slate-900 dark:bg-slate-800 dark:text-slate-100">
                    .tgz
                </code>{' '}
                en la carpeta actual. Desde su proyecto, instale ese archivo indicando su ruta y el
                nombre generado:
            </p>
            <CodePreview label="Terminal · instalar paquete local">
                {'npm install ../ruta/al/paquete-generado.tgz'}
            </CodePreview>
            <aside className="mt-4 rounded-xl border border-indigo-200 bg-indigo-50 p-4 text-sm leading-6 text-indigo-950 dark:border-indigo-900 dark:bg-indigo-950/40 dark:text-indigo-200">
                Reemplace la ruta de ejemplo por la ubicación y el nombre reales del archivo `.tgz`
                que generó `npm pack`.
            </aside>
        </section>

        <nav aria-label="Navegación de la documentación" className="flex flex-wrap justify-between gap-4 border-t border-slate-200 pt-6 dark:border-slate-800">
            <Link
                to="/"
                className="inline-flex items-center gap-2 rounded-md font-medium text-indigo-700 hover:text-indigo-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-600 dark:text-indigo-300 dark:hover:text-indigo-100 dark:focus-visible:outline-indigo-400">
                <ArrowLeft aria-hidden="true" size={17} />
                Introducción
            </Link>
            <Link
                to="/instalation"
                className="inline-flex items-center gap-2 rounded-md font-medium text-indigo-700 hover:text-indigo-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-600 dark:text-indigo-300 dark:hover:text-indigo-100 dark:focus-visible:outline-indigo-400">
                Instalación
                <ArrowRight aria-hidden="true" size={17} />
            </Link>
        </nav>
    </article>
);
