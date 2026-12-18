import { Skeleton, SkeletonTable } from '../../project/src/components/Skeleton';
import { CodePreview } from '@components/CodePreview';

const props = [
    [
        'variant',
        "'rect' | 'circle' | 'text'",
        "'rect'",
        'Forma del placeholder: esquinas redondeadas, círculo o trazo corto de texto.',
    ],
    [
        'animated',
        'boolean',
        'true',
        'Activa el pulso visual; también respeta la preferencia de movimiento reducido del sistema.',
    ],
    [
        'className',
        'string',
        "''",
        'Clases adicionales para definir alto, ancho, color u otros estilos.',
    ],
    [
        'Atributos span',
        'React.HTMLAttributes<HTMLSpanElement>',
        '—',
        'Atributos HTML adicionales del elemento span; la librería establece aria-hidden="true".',
    ],
] as const;

const tableProps = [
    [
        'rows',
        'number',
        '5',
        'Cantidad de filas placeholder. Los valores no finitos se convierten en cero y los decimales se truncan.',
    ],
    [
        'columns',
        'number',
        '4',
        'Cantidad de columnas si columnWidths no tiene elementos. Se normaliza como rows.',
    ],
    [
        'columnWidths',
        '(string | undefined)[]',
        '—',
        'Lista opcional de anchos por columna; su longitud determina el número de columnas si no está vacía.',
    ],
    [
        'defaultWidth',
        'string',
        "'60px'",
        'Ancho aplicado a cada columna que no tenga un valor definido en columnWidths.',
    ],
    ['showHeader', 'boolean', 'true', 'Muestra u oculta la fila placeholder del encabezado.'],
] as const;

function DocSection({
    id,
    number,
    title,
    description,
    children,
}: {
    id: string;
    number: string;
    title: string;
    description?: string;
    children: React.ReactNode;
}) {
    return (
        <section
            id={id}
            className="scroll-mt-8 border-t border-slate-200 py-12 dark:border-slate-800">
            <p className="text-xs font-bold uppercase tracking-[.18em] text-cyan-700 dark:text-cyan-400">
                {number} · Skeleton
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
                {title}
            </h2>
            {description && (
                <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600 dark:text-slate-300">
                    {description}
                </p>
            )}
            <div className="mt-7">{children}</div>
        </section>
    );
}

function PropsTable({ rows }: { rows: ReadonlyArray<readonly [string, string, string, string]> }) {
    return (
        <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
            <table className="w-full min-w-[850px] text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                    <tr>
                        {['Prop', 'Tipo', 'Default', 'Descripción'].map((x) => (
                            <th key={x} className="px-4 py-3">
                                {x}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {rows.map(([name, type, fallback, description]) => (
                        <tr
                            key={name}
                            className="border-t border-slate-100 align-top dark:border-slate-800">
                            <td className="px-4 py-3 font-mono text-xs font-semibold text-cyan-800 dark:text-cyan-300">
                                {name}
                            </td>
                            <td className="px-4 py-3 font-mono text-xs text-slate-600 dark:text-slate-300">
                                {type}
                            </td>
                            <td className="px-4 py-3 font-mono text-xs text-slate-600 dark:text-slate-300">
                                {fallback}
                            </td>
                            <td className="px-4 py-3 leading-6 text-slate-600 dark:text-slate-300">
                                {description}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export const SkeletonDocumentationPage = () => (
    <main className="min-h-screen bg-[#f5f8fa] text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
        <div className="mx-auto grid max-w-[1600px] gap-8 px-5 py-10 lg:grid-cols-[minmax(0,1fr)_220px] lg:px-8 xl:gap-10">
            <article className="min-w-0 rounded-3xl border border-slate-200 bg-white px-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 md:px-10">
                <header id="top" className="py-12">
                    <div className="flex flex-wrap gap-2">
                        <span className="rounded-full bg-cyan-50 px-3 py-1 text-xs font-semibold text-cyan-800 dark:bg-cyan-950 dark:text-cyan-200">
                            @tdi/ui-components
                        </span>
                        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                            components/Skeleton
                        </span>
                    </div>
                    <h1 className="mt-5 text-4xl font-black tracking-tight">Skeleton</h1>
                    <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-600 dark:text-slate-300">
                        Placeholders visuales para comunicar que el contenido está cargando. Incluye
                        formas simples y una tabla esqueleto configurable.
                    </p>
                    <div className="mt-7 space-y-6 rounded-2xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-950">
                        <div aria-label="Cargando perfil" className="flex items-center gap-4">
                            <Skeleton variant="circle" className="h-14 w-14 shrink-0" />
                            <div className="flex-1 space-y-2">
                                <Skeleton variant="text" className="h-5 w-1/3" />
                                <Skeleton variant="text" className="h-4 w-2/3" />
                            </div>
                        </div>
                        <SkeletonTable rows={3} columns={3} />
                        <p className="text-xs text-slate-500 dark:text-slate-400">Animación pulse activa: estos bloques representan el contenido mientras se carga.</p>
                    </div>
                </header>

                <DocSection
                    id="overview"
                    number="01"
                    title="Introducción"
                    description="Skeleton no contiene datos ni controla el estado de carga; se muestra condicionalmente desde el componente que obtiene los datos.">
                    <div className="grid gap-4 sm:grid-cols-3">
                        {[
                            [
                                'Skeleton',
                                'Placeholder span con variante rect, circle o text y tamaño definido por clases.',
                            ],
                            [
                                'SkeletonTable',
                                'Tabla accesible como estado de carga, con filas, columnas y anchos configurables.',
                            ],
                            [
                                'Movimiento reducido',
                                'La animación pulse se desactiva automáticamente para usuarios con prefers-reduced-motion.',
                            ],
                        ].map(([title, text]) => (
                            <div
                                key={title}
                                className="rounded-2xl border border-slate-200 p-5 dark:border-slate-800">
                                <h3 className="font-semibold">{title}</h3>
                                <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
                                    {text}
                                </p>
                            </div>
                        ))}
                    </div>
                </DocSection>

                <DocSection
                    id="import"
                    number="02"
                    title="Importación"
                    description="Ambos componentes son exportaciones nombradas desde el directorio Skeleton.">
                    <CodePreview
                        label="Skeleton · importación"
                        preview={
                            <div className="space-y-2">
                                <Skeleton className="h-4 w-40" />
                                <SkeletonTable rows={2} columns={3} />
                            </div>
                        }>{`import { Skeleton, SkeletonTable } from '@tdi/ui-components';\n\nfunction LoadingState() {\n  return (\n    <section aria-label="Cargando contenido">\n      <Skeleton variant="text" className="h-5 w-48" />\n      <SkeletonTable rows={4} columns={3} />\n    </section>\n  );\n}`}</CodePreview>
                </DocSection>

                <DocSection
                    id="examples"
                    number="03"
                    title="Ejemplos de uso"
                    description="Los ejemplos instancian las exportaciones Skeleton y SkeletonTable del proyecto fuente.">
                    <div className="grid gap-6 xl:grid-cols-2">
                        <div className="space-y-4 rounded-2xl border border-slate-200 p-5 dark:border-slate-800">
                            <h3 className="font-semibold">Variantes con pulso</h3>
                            <div className="flex min-h-24 items-center gap-4 rounded-xl bg-white p-4 dark:bg-slate-950">
                                <Skeleton variant="rect" className="h-14 w-24 shrink-0" />
                                <Skeleton variant="circle" className="h-14 w-14 shrink-0" />
                                <div className="flex-1 space-y-2">
                                    <Skeleton variant="text" className="h-4 w-4/5" />
                                    <Skeleton variant="text" className="h-3 w-3/5" />
                                </div>
                            </div>
                            <CodePreview
                                label="Variantes"
                                preview={
                                    <div className="flex items-center gap-3">
                                        <Skeleton variant="rect" className="h-14 w-24" />
                                        <Skeleton variant="circle" className="h-14 w-14" />
                                        <Skeleton variant="text" className="h-4 w-28" />
                                    </div>
                                }>{`<Skeleton variant="rect" className="h-12 w-24" />\n<Skeleton variant="circle" className="h-12 w-12" />\n<Skeleton variant="text" animated={false} className="h-4 w-28" />`}</CodePreview>
                        </div>
                        <div className="space-y-4 rounded-2xl border border-slate-200 p-5 dark:border-slate-800">
                            <h3 className="font-semibold">Tabla configurable</h3>
                            <SkeletonTable rows={3} columnWidths={['180px', '120px', '220px']} />
                            <CodePreview
                                label="SkeletonTable"
                                preview={
                                    <SkeletonTable
                                        rows={3}
                                        columnWidths={['180px', '120px', '220px']}
                                    />
                                }>{`<SkeletonTable\n  rows={3}\n  columnWidths={['180px', '120px', '220px']}\n  defaultWidth="140px"\n  showHeader\n/>`}</CodePreview>
                        </div>
                    </div>
                </DocSection>

                <DocSection id="props" number="04" title="Props de Skeleton">
                    <PropsTable rows={props} />
                </DocSection>
                <DocSection id="table-props" number="05" title="Props de SkeletonTable">
                    <PropsTable rows={tableProps} />
                    <p className="mt-4 rounded-xl bg-slate-50 p-4 text-sm leading-6 text-slate-600 dark:bg-slate-800/60 dark:text-slate-300">
                        El ancho indicado se aplica como width y minWidth en cada celda. El
                        componente no acepta className ni props de tabla adicionales.
                    </p>
                </DocSection>
                <DocSection id="accessibility" number="06" title="Accesibilidad y notas">
                    <ul className="space-y-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
                        <li className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60">
                            <strong className="text-slate-900 dark:text-slate-100">
                                Placeholder simple:
                            </strong>{' '}
                            Skeleton usa aria-hidden="true" para que el elemento decorativo no se
                            anuncie como contenido.
                        </li>
                        <li className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60">
                            <strong className="text-slate-900 dark:text-slate-100">Tabla:</strong>{' '}
                            SkeletonTable incluye un anuncio sr-only con role="status" y el texto
                            “Cargando…”.
                        </li>
                        <li className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60">
                            <strong className="text-slate-900 dark:text-slate-100">
                                Tamaño y tema:
                            </strong>{' '}
                            define alto y ancho con className en Skeleton. El color de base usa el
                            token base-400 del tema consumidor.
                        </li>
                        <li className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60">
                            <strong className="text-slate-900 dark:text-slate-100">Uso:</strong>{' '}
                            reemplaza el placeholder por el contenido real cuando termine la carga
                            para evitar anuncios de estado obsoletos.
                        </li>
                    </ul>
                </DocSection>

                <footer className="border-t border-slate-200 py-7 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                    Fuente: src/project/src/components/Skeleton y
                    src/project/src/models/components/skeleton.ts.
                </footer>
            </article>
            <aside className="order-first lg:order-none lg:sticky lg:top-8 lg:h-fit">
                <p className="text-sm font-extrabold tracking-tight">
                    TDI <span className="text-cyan-700 dark:text-cyan-400">/ Componentes</span>
                </p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    Componentes interno
                </p>
                <nav className="mt-8 flex gap-2 overflow-x-auto lg:flex-col" aria-label="Secciones">
                    {[
                        ['overview', 'Introducción'],
                        ['import', 'Importación'],
                        ['examples', 'Ejemplos'],
                        ['props', 'Props'],
                        ['table-props', 'SkeletonTable'],
                        ['accessibility', 'Accesibilidad'],
                    ].map(([id, label]) => (
                        <a
                            key={id}
                            href={`#${id}`}
                            className="whitespace-nowrap rounded-lg px-3 py-2 text-sm text-slate-600 hover:bg-white hover:text-cyan-800 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-cyan-300">
                            {label}
                        </a>
                    ))}
                </nav>
            </aside>
        </div>
    </main>
);
