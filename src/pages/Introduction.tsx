import { ArrowRight, BookOpen, Boxes, KeyRound, Settings2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const topics = [
    {
        number: '01',
        title: 'Requisitos y acceso',
        description:
            'Solicitar los permisos necesarios con el gerente o encargado del área para consultar el registro o repositorio privado.',
        icon: KeyRound,
    },
    {
        number: '02',
        title: 'Configuración del proyecto',
        description:
            'Generar las llaves (token) de Bitbuket y variables de entorno de npm en .npmrc para poder consumir o realizar cambios a la librería',
        icon: Settings2,
    },
    {
        number: '03',
        title: 'Instalación y consumo',
        description:
            'Instalar la versión autorizada, importar los estilos requeridos y utilizar los componentes.',
        icon: Boxes,
    },
    {
        number: '04',
        title: 'Uso de componentes',
        description:
            'Consultar ejemplos, propiedades disponibles y recomendaciones para integrar cada componente en su proyecto.',
        icon: BookOpen,
    },
];

export const Introduction = () => (
    <article className="">
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
            Documentación interna
        </p>
        <h1 className="mb-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-white md:text-4xl">
            Librería de componentes
        </h1>
        <p className="mb-3 text-lg leading-8 text-slate-900 dark:text-slate-300">
            Esta guía reúne los pasos para integrar la librería interna de componentes a los
            proyectos internos de la empresa y de su respectiva usabilidad.
        </p>
        <p className="mb-8 leading-8 text-lg text-slate-900 dark:text-slate-400">
            Antes de instalar la librería, revise los requisitos y prepare la configuración del
            proyecto. Después encontrará las instrucciones de acceso, instalación y consumo, junto
            con ejemplos prácticos de cada componente.
        </p>

        <section aria-labelledby="documentation-path" className="mb-8">
            <h2
                id="documentation-path"
                className="mb-3 text-xl font-semibold text-slate-900 dark:text-white">
                Qué encontrará
            </h2>
            <ol className="grid gap-3 sm:grid-cols-2">
                {topics.map(({ number, title, description, icon: Icon }) => (
                    <li
                        key={number}
                        className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
                        <div className="mb-3 flex items-center justify-between">
                            <span className="text-sm font-semibold text-indigo-600 dark:text-indigo-400">
                                {number}
                            </span>
                            <Icon
                                aria-hidden="true"
                                size={19}
                                className="text-slate-500 dark:text-slate-400"
                            />
                        </div>
                        <h3 className="mb-2 font-semibold text-slate-900 dark:text-slate-100">
                            {title}
                        </h3>
                        <p className="text-sm leading-6 text-slate-600 dark:text-slate-400">
                            {description}
                        </p>
                    </li>
                ))}
            </ol>
        </section>

        <aside className="mb-8 rounded-xl border border-indigo-200 bg-indigo-50 p-5 dark:border-indigo-900 dark:bg-indigo-950/40">
            <h2 className="mb-2 font-semibold text-indigo-900 dark:text-indigo-100">
                Empieza por la configuración
            </h2>
            <p className="leading-7 text-indigo-900/80 dark:text-indigo-200/80">
                Los pasos de acceso e instalación dependen de la configuración de tu entorno. Reúne
                primero los requisitos y permisos indicados para evitar errores al consumir los
                componentes.
            </p>
        </aside>

        <Link
            to="/getting-started"
            className="inline-flex items-center gap-2 rounded-md font-medium text-indigo-700 hover:text-indigo-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-600 dark:text-indigo-300 dark:hover:text-indigo-100 dark:focus-visible:outline-indigo-400">
            Ir a Getting Started
            <ArrowRight aria-hidden="true" size={17} />
        </Link>
    </article>
);
