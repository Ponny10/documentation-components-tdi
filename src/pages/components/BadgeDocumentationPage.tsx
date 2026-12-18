import { useState } from 'react';

import { Check, Clock3, Filter, FlaskConical, X } from 'lucide-react';

import { Badge } from '../../project/src/components/Badge';
import { CodePreview } from '@components/CodePreview';

const props = [
    [
        'text',
        'string',
        "'' (aunque es requerido en el tipo)",
        'Texto visible dentro del badge. El componente define text como requerido en _BadgeProps y además usa una cadena vacía como valor predeterminado al desestructurar.',
    ],
    [
        'bgColor',
        'string',
        "'bg-white'",
        'Clases CSS del fondo o de otros estilos del contenedor. Se insertan directamente en la lista de clases; puedes pasar más de una clase.',
    ],
    [
        'textColor',
        'string',
        'text-base-700 (fallback)',
        'Clase CSS aplicada al componente Text interno para el color del texto.',
    ],
    [
        'className',
        'string',
        "''",
        'Clases adicionales agregadas al contenedor junto con las clases base.',
    ],
    [
        'iconLeft',
        'ReactNode',
        '—',
        'Contenido React opcional antes del texto, por ejemplo un icono.',
    ],
    [
        'iconRight',
        'ReactNode',
        '—',
        'Contenido React opcional después del texto, por ejemplo un icono para quitar un filtro.',
    ],
    [
        'onClick',
        '() => void',
        '—',
        'Si se proporciona, el badge se renderiza como un button y ejecuta esta función al activarlo. Sin esta prop se renderiza como span.',
    ],
    [
        'ariaLabel',
        'string',
        '—',
        'Nombre accesible opcional asignado al button. Resulta especialmente útil si el contenido visual no describe por sí mismo la acción.',
    ],
    [
        'selected',
        'boolean',
        '—',
        'Estado de selección del button: se refleja en aria-pressed y agrega un anillo visual cuando es true. No afecta la apariencia cuando Badge se renderiza como span.',
    ],
] as const;

function Section({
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
                {number} · Badge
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

function Code({ children }: { children: string }) {
    return (
        <pre className="overflow-x-auto rounded-xl bg-slate-950 p-4 text-sm leading-6 text-slate-100">
            <code>{children}</code>
        </pre>
    );
}

export const BadgeDocumentationPage = () => {
    const [selected, setSelected] = useState(false);
    const [filterActive, setFilterActive] = useState(true);

    return (
        <main className="min-h-screen bg-[#f5f8fa] text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
            <div className="mx-auto grid max-w-[1600px] gap-8 px-5 py-10 lg:grid-cols-[minmax(0,1fr)_220px] lg:px-8 xl:gap-10">
                <article className="min-w-0 rounded-3xl border border-slate-200 bg-white px-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 md:px-10">
                    <header id="top" className="py-12">
                        <div className="flex flex-wrap gap-2">
                            <span className="rounded-full bg-cyan-50 px-3 py-1 text-xs font-semibold text-cyan-800 dark:bg-cyan-950 dark:text-cyan-200">
                                @tdi/ui-components
                            </span>
                            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                                components/Badge
                            </span>
                        </div>
                        <h1 className="mt-5 text-4xl font-black tracking-tight">Badge</h1>
                        <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-600 dark:text-slate-300">
                            Etiqueta compacta para mostrar estados, categorías o filtros. Puede ser
                            informativa o convertirse en un control seleccionable cuando recibe
                            onClick.
                        </p>
                        <div className="mt-7 flex flex-wrap items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-950">
                            <Badge
                                text="Disponible"
                                bgColor="bg-emerald-100"
                                textColor="text-emerald-800"
                                iconLeft={<Check size={14} />}
                            />
                            <Badge
                                text="Pendiente"
                                bgColor="bg-amber-100"
                                textColor="text-amber-800"
                                iconLeft={<Clock3 size={14} />}
                            />
                            <Badge
                                text="Filtro activo"
                                bgColor="bg-indigo-100"
                                textColor="text-indigo-800"
                                iconLeft={<Filter size={14} />}
                                onClick={() => setFilterActive((active) => !active)}
                                selected={filterActive}
                                ariaLabel="Alternar filtro activo"
                            />
                        </div>
                    </header>

                    <Section
                        id="import"
                        number="01"
                        title="Importación"
                        description="Importa Badge desde el paquete de componentes. Si agregas onClick, el badge se representa como un botón interactivo.">
                        <CodePreview
                            label="Badge · importación y uso"
                            preview={<Badge text="Disponible" bgColor="bg-emerald-100" textColor="text-emerald-800" onClick={() => setSelected((value) => !value)} selected={selected} ariaLabel="Alternar estado disponible" />}>
                            {`import { Badge } from '@tdi/ui-components';\n\nexport function Example() {\n  return (\n    <Badge\n      text="Disponible"\n      onClick={handleSelect}\n      selected={isSelected}\n      ariaLabel="Alternar estado disponible"\n    />\n  );\n}`}
                        </CodePreview>
                    </Section>

                    <Section
                        id="overview"
                        number="02"
                        title="Descripción"
                        description="El componente siempre incluye un icono izquierdo opcional, un Text interno y un icono derecho opcional. Su elemento HTML depende de si se proporciona onClick.">
                        <div className="grid gap-4 sm:grid-cols-3">
                            {[
                                [
                                    'Informativo',
                                    'Sin onClick, el contenido se representa dentro de un span.',
                                ],
                                [
                                    'Interactivo',
                                    'Con onClick, se representa como button type="button" y admite selección.',
                                ],
                                [
                                    'Personalizable',
                                    'Configura texto, colores, clases e iconos con ReactNode.',
                                ],
                            ].map(([title, description]) => (
                                <div
                                    key={title}
                                    className="rounded-2xl border border-slate-200 p-5 dark:border-slate-800">
                                    <h3 className="font-semibold">{title}</h3>
                                    <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
                                        {description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </Section>

                    <Section
                        id="examples"
                        number="03"
                        title="Formas de uso"
                        description="Estos ejemplos muestran el Badge real y algunas combinaciones típicas del proyecto.">
                        <div className="grid gap-6 xl:grid-cols-2">
                            <div className="space-y-4 rounded-2xl border border-slate-200 p-5 dark:border-slate-800">
                                <h3 className="font-semibold">Badge de estado</h3>
                                <Badge
                                    text="Disponible"
                                    bgColor="bg-green-700"
                                    textColor="text-green-100"
                                    iconLeft={<FlaskConical size={15} className="text-green-100" />}
                                />
                                <Code>{`<Badge\n  text="Disponible"\n  bgColor="bg-green-700"\n  textColor="text-green-100"\n  iconLeft={<FlaskConical size={15} />}\n/>`}</Code>
                                <p className="text-xs leading-5 text-slate-500 dark:text-slate-400">
                                    Patrón de estado similar a los badges usados en el módulo de
                                    banco de sangre.
                                </p>
                            </div>
                            <div className="space-y-4 rounded-2xl border border-slate-200 p-5 dark:border-slate-800">
                                <h3 className="font-semibold">Control seleccionable</h3>
                                <Badge
                                    text="Seleccionarme"
                                    bgColor="bg-sky-100"
                                    textColor="text-sky-900"
                                    onClick={() => setSelected((value) => !value)}
                                    selected={selected}
                                    ariaLabel="Alternar selección de ejemplo"
                                />
                                <Code>{`<Badge\n  text="Seleccionarme"\n  onClick={() => setSelected((value) => !value)}\n  selected={selected}\n  ariaLabel="Alternar selección"\n/>`}</Code>
                                <p className="text-xs leading-5 text-slate-500 dark:text-slate-400">
                                    Presiona el badge para alternar aria-pressed y el anillo de
                                    selección.
                                </p>
                            </div>
                            <div className="space-y-4 rounded-2xl border border-slate-200 p-5 dark:border-slate-800">
                                <h3 className="font-semibold">Iconos a ambos lados</h3>
                                <Badge
                                    text="Filtro aplicado"
                                    bgColor="bg-violet-100"
                                    textColor="text-violet-900"
                                    iconLeft={<Filter size={14} />}
                                    iconRight={<X size={14} />}
                                />
                                <Code>{`<Badge\n  text="Filtro aplicado"\n  iconLeft={<Filter size={14} />}\n  iconRight={<X size={14} />}\n/>`}</Code>
                            </div>
                            <div className="space-y-4 rounded-2xl border border-slate-200 p-5 dark:border-slate-800">
                                <h3 className="font-semibold">Quitar chip de filtro</h3>
                                <Badge
                                    text="Estatus: pendiente"
                                    bgColor="bg-slate-200"
                                    textColor="text-slate-800"
                                    iconRight={<X size={14} />}
                                    onClick={() => setFilterActive(false)}
                                    ariaLabel="Quitar filtro de estatus pendiente"
                                />
                                <p className="text-sm text-slate-600 dark:text-slate-300">
                                    {filterActive
                                        ? 'El ejemplo de filtro está activo.'
                                        : 'El ejemplo de filtro se quitó.'}
                                </p>
                                <Code>{`<Badge\n  text="Estatus: pendiente"\n  iconRight={<X size={14} />}\n  onClick={removeFilter}\n  ariaLabel="Quitar filtro de estatus pendiente"\n/>`}</Code>
                            </div>
                            <div className="space-y-4 rounded-2xl border border-slate-200 p-5 dark:border-slate-800">
                                <h3 className="font-semibold">Clases adicionales</h3>
                                <Badge
                                    text="Con borde"
                                    bgColor="bg-white"
                                    textColor="text-slate-800"
                                    className="border border-slate-300 shadow-sm dark:border-slate-600"
                                />
                                <Code>{`<Badge\n  text="Con borde"\n  bgColor="bg-white"\n  className="border border-slate-300 shadow-sm"\n/>`}</Code>
                            </div>
                        </div>
                    </Section>

                    <Section
                        id="behavior"
                        number="04"
                        title="Presentación y selección"
                        description="Badge conserva el mismo tamaño compacto y forma redondeada; el estado interactivo agrega semántica de botón y una indicación de selección.">
                        <div className="grid gap-6 md:grid-cols-2">
                            <div className="rounded-2xl border border-slate-200 p-5 dark:border-slate-800">
                                <h3 className="mb-4 font-semibold">Informativos (span)</h3>
                                <div className="flex flex-wrap gap-3">
                                    <Badge
                                        text="Nuevo"
                                        bgColor="bg-blue-100"
                                        textColor="text-blue-800"
                                    />
                                    <Badge
                                        text="En proceso"
                                        bgColor="bg-amber-100"
                                        textColor="text-amber-900"
                                    />
                                    <Badge
                                        text="Cancelado"
                                        bgColor="bg-rose-100"
                                        textColor="text-rose-800"
                                    />
                                </div>
                                <Code>{`<Badge text="Nuevo" bgColor="bg-blue-100" />`}</Code>
                            </div>
                            <div className="rounded-2xl border border-slate-200 p-5 dark:border-slate-800">
                                <h3 className="mb-4 font-semibold">Seleccionables (button)</h3>
                                <div className="flex flex-wrap gap-3">
                                    <Badge
                                        text="Inactivo"
                                        onClick={() => setSelected(false)}
                                        selected={!selected}
                                    />
                                    <Badge
                                        text="Activo"
                                        onClick={() => setSelected(true)}
                                        selected={selected}
                                    />
                                </div>
                                <Code>{`<Badge\n  text="Activo"\n  onClick={handleSelect}\n  selected={isSelected}\n/>`}</Code>
                            </div>
                        </div>
                        <ul className="mt-5 space-y-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
                            <li className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60">
                                <strong className="text-slate-900 dark:text-slate-100">
                                    Estructura visual:
                                </strong>{' '}
                                siempre aplica flex, w-fit, items-center, rounded-full, gap-1, px-3,
                                py-1 y text-xs.
                            </li>
                            <li className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60">
                                <strong className="text-slate-900 dark:text-slate-100">
                                    Cuando es botón:
                                </strong>{' '}
                                usa type="button", cursor pointer y foco visible. selected activa
                                ring-2 y aria-pressed.
                            </li>
                            <li className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60">
                                <strong className="text-slate-900 dark:text-slate-100">
                                    Cuando es informativo:
                                </strong>{' '}
                                se renderiza como span y selected no agrega estado visual ni
                                semántico.
                            </li>
                        </ul>
                    </Section>

                    <Section
                        id="props"
                        number="05"
                        title="Referencia de props"
                        description="El contrato de props se define en _BadgeProps del proyecto.">
                        <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
                            <table className="w-full min-w-212.5 text-left text-sm">
                                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                                    <tr>
                                        <th className="px-4 py-3">Prop</th>
                                        <th className="px-4 py-3">Tipo</th>
                                        <th className="px-4 py-3">Default</th>
                                        <th className="px-4 py-3">Descripción</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {props.map(([name, type, defaultValue, description]) => (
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
                                                {defaultValue}
                                            </td>
                                            <td className="px-4 py-3 leading-6 text-slate-600 dark:text-slate-300">
                                                {description}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </Section>

                    <Section
                        id="accessibility"
                        number="06"
                        title="Accesibilidad y notas de integración">
                        <ul className="space-y-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
                            <li className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60">
                                <strong className="text-slate-900 dark:text-slate-100">
                                    Nombre accesible:
                                </strong>{' '}
                                define ariaLabel para describir la acción de un badge interactivo,
                                especialmente si tiene iconos o un texto ambiguo.
                            </li>
                            <li className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60">
                                <strong className="text-slate-900 dark:text-slate-100">
                                    Selección:
                                </strong>{' '}
                                selected se comunica como aria-pressed únicamente cuando onClick
                                hace que el badge sea un button.
                            </li>
                            <li className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60">
                                <strong className="text-slate-900 dark:text-slate-100">
                                    Iconos:
                                </strong>{' '}
                                iconLeft e iconRight aceptan cualquier ReactNode. Marca los iconos
                                decorativos como aria-hidden si sus componentes no lo hacen por sí
                                mismos.
                            </li>
                            <li className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60">
                                <strong className="text-slate-900 dark:text-slate-100">
                                    Tema oscuro:
                                </strong>{' '}
                                Badge no trae una paleta dark propia; bgColor, textColor y className
                                deben incluir clases dark: cuando se requiere una apariencia
                                distinta por tema.
                            </li>
                        </ul>
                        <div className="mt-5 rounded-xl border border-cyan-200 bg-cyan-50 p-4 text-sm leading-6 text-cyan-950 dark:border-cyan-900 dark:bg-cyan-950/40 dark:text-cyan-100">
                            <strong>Detalle de API:</strong> el badge estático es un span. Para
                            obtener el button, el componente requiere onClick; ariaLabel y selected
                            por sí solas no cambian el elemento.
                        </div>
                    </Section>

                    <footer className="border-t border-slate-200 py-7 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                        Fuente: src/project/src/components/Badge/index.tsx y
                        src/project/src/models/components/badge.ts. Ejemplos de integración
                        consultados en EstatusBolsa y Simbologia.
                    </footer>
                </article>

                <aside className="order-first lg:order-0 lg:sticky lg:top-8 lg:h-fit">
                    <p className="text-sm font-extrabold tracking-tight">
                        TDI <span className="text-cyan-700 dark:text-cyan-400">/ Componentes</span>
                    </p>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                        Componentes interno
                    </p>
                    <nav
                        className="mt-8 flex gap-2 overflow-x-auto lg:flex-col"
                        aria-label="Secciones">
                        {[
                            ['import', 'Importación'],
                            ['overview', 'Descripción'],
                            ['examples', 'Ejemplos'],
                            ['behavior', 'Presentación'],
                            ['props', 'Props'],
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
};

