import { useState } from 'react';
import Button from '../../project/src/components/Button';
import { Svg } from '../../project/src/components/Svg';

const variants = [
    'primary',
    'secondary',
    'tertiary',
    'ghost',
    'danger',
    'dangerSoft',
    'success',
    'warning',
    'info',
    'error',
    'outline',
    'base',
    'accent',
    'neutral',
    'switch',
    'custom',
] as const;
const sizes = ['sm', 'md', 'lg'] as const;

const props = [
    ['children', 'ReactNode', '—', 'Contenido React. Tiene prioridad sobre text.'],
    ['text', 'string', '—', 'Texto de respaldo cuando no hay children.'],
    [
        'typeButton',
        '_TypeButton',
        'base',
        'Variante visual. Acepta primary, secondary, tertiary, ghost, danger, dangerSoft, success, warning, info, error, outline, base, accent, neutral, switch y custom.',
    ],
    ['size', '_ButtonSize', 'sm', 'Tamaño del botón: sm, md o lg.'],
    ['svgName', '_typeSvg', '—', 'Nombre registrado en el catálogo Svg de la aplicación.'],
    [
        'svgPosition',
        '"left" | "right" | "only"',
        'left',
        'Coloca el SVG antes o después del contenido; only muestra solo el icono.',
    ],
    ['svgSize', 'number', '14', 'Ancho y alto del SVG.'],
    ['svgFill', 'string', 'currentColor', 'Color de relleno del SVG.'],
    ['svgHoverFill', 'string', '—', 'Color hover enviado al componente Svg.'],
    [
        'tooltip',
        'string',
        '—',
        'Texto de tooltip pasado al SVG y considerado para el caso icon-only.',
    ],
    [
        'title',
        'string',
        '—',
        'Título nativo; sirve de fallback de tooltip/accesibilidad para icon-only.',
    ],
    [
        'disabled',
        'boolean',
        'false',
        'Deshabilita el botón. Si hay reasonDisabled, el wrapper expone esa razón como title.',
    ],
    [
        'reasonDisabled',
        'string | string[]',
        '—',
        'Razón cuando disabled=true; los elementos no vacíos se unen con " | ".',
    ],
    [
        'loading',
        'boolean',
        'false',
        'Muestra spinner, define aria-busy y también deshabilita el botón.',
    ],
    [
        'onClick',
        '(event?: MouseEvent<HTMLButtonElement>) => void',
        '—',
        'Manejador de clic del botón.',
    ],
    ['type', '"button" | "submit" | "reset"', 'button', 'Tipo HTML del botón.'],
    ['className', 'string', '""', 'Clases extra añadidas tras las clases base, tamaño y variante.'],
    ['style', 'CSSProperties', '{}', 'Estilos en línea del elemento button.'],
    [
        'Atributos HTML',
        'ButtonHTMLAttributes<HTMLButtonElement>',
        '—',
        'Incluye aria-*, name, value, form, id y data-*; _ButtonProps agrega onMouseDown.',
    ],
];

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
        <section id={id} className="scroll-mt-8 border-t border-slate-200 py-12">
            <p className="text-xs font-bold uppercase tracking-[.18em] text-cyan-700">
                {number} · Button
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950">{title}</h2>
            {description && (
                <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">{description}</p>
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

export const ButtonDocumentationPage = () => {
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState('Presiona un botón de ejemplo para ver la interacción.');
    const click = (label: string) => () => setStatus(`onClick ejecutado: ${label}`);
    const runLoading = () => {
        setLoading(true);
        setStatus('Simulando una operación en curso…');
        window.setTimeout(() => setLoading(false), 1500);
    };
    return (
        <main className="min-h-screen bg-[#f5f8fa] text-slate-900">
            <div className="mx-auto grid max-w-7xl gap-10 px-5 py-10 lg:grid-cols-[220px_minmax(0,1fr)] lg:px-8">
                <aside className="lg:sticky lg:top-8 lg:h-fit">
                    <p className="text-sm font-extrabold tracking-tight">
                        TDI <span className="text-cyan-700 dark:text-cyan-400">/ Componentes</span>
                    </p>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Componentes interno</p>
                    <nav
                        className="mt-8 flex gap-2 overflow-x-auto lg:flex-col"
                        aria-label="Secciones">
                        {[
                            ['overview', 'Descripción'],
                            ['examples', 'Ejemplos'],
                            ['variants', 'Variantes'],
                            ['sizes', 'Tamaños y estados'],
                            ['props', 'Props'],
                            ['svg', 'Catálogo SVG'],
                            ['accessibility', 'Accesibilidad'],
                        ].map(([id, label]) => (
                            <a
                                key={id}
                                href={`#${id}`}
                                className="whitespace-nowrap rounded-lg px-3 py-2 text-sm text-slate-600 hover:bg-white hover:text-cyan-800">
                                {label}
                            </a>
                        ))}
                    </nav>
                </aside>
                <article className="min-w-0 rounded-3xl border border-slate-200 bg-white px-6 shadow-sm md:px-10">
                    <header id="top" className="py-12">
                        <div className="flex flex-wrap gap-2">
                            <span className="rounded-full bg-cyan-50 px-3 py-1 text-xs font-semibold text-cyan-800">
                                @tdi/ui-components
                            </span>
                            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                                components/Button
                            </span>
                        </div>
                        <h1 className="mt-5 text-4xl font-black tracking-tight">Button</h1>
                        <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-600">
                            Botón de acción de la aplicación. Soporta variantes visuales, tres
                            tamaños, estados disabled/loading y SVG del catálogo interno.
                        </p>
                        <div className="mt-7 flex flex-wrap gap-3">
                            <Button
                                text="Acción principal"
                                typeButton="primary"
                                onClick={click('Acción principal')}
                            />
                            <Button
                                text="Acción con SVG"
                                svgName="add"
                                typeButton="secondary"
                                onClick={click('Agregar')}
                            />
                        </div>
                        <div
                            className="mt-6 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600"
                            role="status">
                            {status}
                        </div>
                    </header>
                    <Section
                        id="overview"
                        number="01"
                        title="Descripción"
                        description="El componente renderiza un elemento HTML button dentro de un span. Su API usa svgName/svgPosition y obtiene el gráfico del componente Svg de la aplicación.">
                        <div className="grid gap-4 sm:grid-cols-3">
                            {[
                                [
                                    'Contenido',
                                    'children prevalece sobre text; ambos aceptan contenido visible según el tipo declarado.',
                                ],
                                [
                                    'SVG integrado',
                                    'svgName selecciona un SVG registrado y permite ajustar posición, tamaño y color.',
                                ],
                                [
                                    'Estado ocupado',
                                    'loading presenta spinner, aria-busy y deshabilita la acción.',
                                ],
                            ].map(([t, d]) => (
                                <div key={t} className="rounded-2xl border border-slate-200 p-5">
                                    <h3 className="font-semibold">{t}</h3>
                                    <p className="mt-2 text-sm leading-6 text-slate-600">{d}</p>
                                </div>
                            ))}
                        </div>
                    </Section>
                    <Section
                        id="examples"
                        number="02"
                        title="Ejemplos de uso"
                        description="Los ejemplos siguen el API de cbk-web-frontend y usan nombres comprobados en el catálogo Svg de esa aplicación.">
                        <div className="grid gap-6 xl:grid-cols-2">
                            <div className="space-y-4 rounded-2xl border border-slate-200 p-5">
                                <h3 className="font-semibold">Acción básica</h3>
                                <Button
                                    text="Guardar"
                                    typeButton="primary"
                                    onClick={click('Guardar')}
                                />
                                <Code>{`<Button text="Guardar" onClick={handleSave} />`}</Code>
                            </div>
                            <div className="space-y-4 rounded-2xl border border-slate-200 p-5">
                                <h3 className="font-semibold">Envío de formulario</h3>
                                <Button
                                    text="Ingresar"
                                    type="submit"
                                    typeButton="custom"
                                    className="bg-base-700 text-white"
                                    onClick={click('Ingresar')}
                                />
                                <Code>{`<Button text="Ingresar" type="submit" typeButton="primary" />`}</Code>
                            </div>
                            <div className="space-y-4 rounded-2xl border border-slate-200 p-5">
                                <h3 className="font-semibold">SVG a la izquierda o derecha</h3>
                                <div className="flex flex-wrap gap-3">
                                    <Button
                                        text="Agregar"
                                        svgName="add"
                                        onClick={click('Agregar')}
                                    />
                                    <Button
                                        text="Buscar"
                                        svgName="search"
                                        svgPosition="right"
                                        typeButton="outline"
                                        onClick={click('Buscar')}
                                    />
                                </div>
                                <Code>{`<Button text="Agregar" svgName="add" />
<Button text="Buscar" svgName="search" svgPosition="right" />`}</Code>
                            </div>
                            <div className="space-y-4 rounded-2xl border border-slate-200 p-5">
                                <h3 className="font-semibold">Solo SVG con nombre accesible</h3>
                                <Button
                                    svgName="pencil"
                                    svgPosition="only"
                                    title="Editar"
                                    aria-label="Editar"
                                    typeButton="ghost"
                                    onClick={click('Editar')}
                                />
                                <Code>{`<Button
  svgName="pencil"
  svgPosition="only"
  title="Editar"
  aria-label="Editar"
/>`}</Code>
                                <p className="text-xs leading-5 text-slate-500">
                                    El tooltip de icon-only puede salir de tooltip, title o del
                                    texto configurado para ese SVG.
                                </p>
                            </div>
                            <div className="space-y-4 rounded-2xl border border-slate-200 p-5">
                                <h3 className="font-semibold">Clases personalizadas</h3>
                                <Button
                                    text="Menú lateral"
                                    typeButton="switch"
                                    className="h-8 w-8 border-0"
                                    aria-label="Abrir menú lateral"
                                    onClick={click('Menú lateral')}
                                />
                                <Code>{`<Button
  text="☰"
  typeButton="switch"
  className="h-8 w-8 border-0"
  aria-label="Abrir menú lateral"
/>`}</Code>
                                <p className="text-xs leading-5 text-slate-500">
                                    Este patrón está basado en Navbar/index.tsx.
                                </p>
                            </div>
                            <div className="space-y-4 rounded-2xl border border-slate-200 p-5">
                                <h3 className="font-semibold">Loading y disabled</h3>
                                <div className="flex flex-wrap gap-3">
                                    <Button
                                        text="Procesar"
                                        loading={loading}
                                        onClick={runLoading}
                                    />
                                    <Button
                                        text="No disponible"
                                        disabled
                                        reasonDisabled={[
                                            'Completa los campos',
                                            'Verifica la información',
                                        ]}
                                    />
                                </div>
                                <Code>{`<Button text="Guardar" loading={isSaving} />
<Button text="No disponible" disabled reasonDisabled="Completa el formulario" />`}</Code>
                            </div>
                        </div>
                    </Section>
                    <Section
                        id="variants"
                        number="03"
                        title="Variantes"
                        description="typeButton selecciona clases definidas en variantCustom.ts. custom no agrega clases de variante; permite construir el aspecto con className y style.">
                        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                            {variants.map((v) => (
                                <div
                                    key={v}
                                    className="flex min-h-24 items-center justify-between gap-2 rounded-xl border border-slate-200 p-4">
                                    <code className="text-xs text-slate-500">{v}</code>
                                    <Button
                                        text="Acción"
                                        size="sm"
                                        typeButton={v}
                                        onClick={click(`variante ${v}`)}
                                    />
                                </div>
                            ))}
                        </div>
                        <p className="mt-5 text-sm leading-6 text-slate-600">
                            <strong>Jerarquía:</strong> primary, secondary, tertiary y ghost.{' '}
                            <strong>Destructivas:</strong> danger y dangerSoft (error es un alias
                            heredado). <strong>Semánticas:</strong> success, warning e info. También
                            existen outline, base, accent, neutral, switch y custom.
                        </p>
                    </Section>
                    <Section id="sizes" number="04" title="Tamaños y estados">
                        <div className="flex flex-wrap items-end gap-5 rounded-2xl border border-slate-200 p-6">
                            {sizes.map((s) => (
                                <div key={s} className="flex flex-col items-center gap-3">
                                    <Button
                                        text={`Tamaño ${s}`}
                                        size={s}
                                        typeButton="primary"
                                        onClick={click(`tamaño ${s}`)}
                                    />
                                    <code className="text-xs text-slate-500">{s}</code>
                                </div>
                            ))}
                        </div>
                        <p className="mt-4 text-sm text-slate-600">
                            Las clases configuradas: sm = h-8, px-3, texto xs; md = h-10, px-4,
                            texto sm; lg = h-12, px-6, texto base.
                        </p>
                        <div className="mt-6 rounded-2xl border border-slate-200 p-5">
                            <h3 className="font-semibold">Combinación de estados</h3>
                            <p className="mt-2 text-sm leading-6 text-slate-600">
                                isDisabled se calcula como disabled || loading. loading también
                                cambia el contenido al spinner y aria-busy a true. La razón de
                                disabled se muestra en el wrapper cuando disabled y reasonDisabled
                                están presentes.
                            </p>
                            <Button text="Guardando" loading typeButton="primary" />
                        </div>
                    </Section>
                    <Section id="props" number="05" title="Referencia de props">
                        <div className="overflow-x-auto rounded-xl border border-slate-200">
                            <table className="w-full min-w-[850px] text-left text-sm">
                                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                                    <tr>
                                        <th className="px-4 py-3">Prop</th>
                                        <th className="px-4 py-3">Tipo</th>
                                        <th className="px-4 py-3">Default</th>
                                        <th className="px-4 py-3">Descripción</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {props.map(([name, type, def, desc]) => (
                                        <tr
                                            key={name}
                                            className="border-t border-slate-100 align-top">
                                            <td className="px-4 py-3 font-mono text-xs font-semibold text-cyan-800">
                                                {name}
                                            </td>
                                            <td className="px-4 py-3 font-mono text-xs text-slate-600">
                                                {type}
                                            </td>
                                            <td className="px-4 py-3 font-mono text-xs text-slate-600">
                                                {def}
                                            </td>
                                            <td className="px-4 py-3 leading-6 text-slate-600">
                                                {desc}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </Section>
                    <Section
                        id="svg"
                        number="06"
                        title="SVG disponibles"
                        description="svgName acepta los identificadores del tipo _typeSvg, vinculados al mapa typeSvgMap. Estos nombres fueron confirmados en el catálogo de cbk-web-frontend.">
                        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                            {[
                                ['add', 'Agregar'],
                                ['search', 'Buscar'],
                                ['pencil', 'Editar'],
                                ['trash', 'Eliminar'],
                                ['floppy', 'Guardar'],
                                ['eye', 'Visualizar'],
                                ['eye_slash', 'Ocultar'],
                                ['printer', 'Imprimir'],
                                ['calendar', 'Calendario'],
                                ['check2_all', 'Confirmar'],
                                ['ban', 'Cancelar'],
                                ['refresh', 'Actualizar'],
                            ].map(([name, label]) => (
                                <div
                                    key={name}
                                    className="flex items-center gap-3 rounded-xl border border-slate-200 p-4">
                                    <Svg name={name as any} size={18} />
                                    <span>
                                        <code className="block text-xs font-semibold">{name}</code>
                                        <span className="text-xs text-slate-500">{label}</span>
                                    </span>
                                </div>
                            ))}
                        </div>
                        <p className="mt-4 text-sm leading-6 text-slate-600">
                            Para obtener la lista completa y sus tipos, consulta{' '}
                            <code>components/Svg/typeCustom.tsx</code> y{' '}
                            <code>models/components/svg.ts</code>. El texto de tooltip
                            predeterminado está en <code>components/Svg/tooltipCustom.ts</code>;
                            algunos SVG tienen tooltip vacío.
                        </p>
                    </Section>
                    <Section
                        id="accessibility"
                        number="07"
                        title="Accesibilidad y notas de integración">
                        <ul className="space-y-3 text-sm leading-6 text-slate-600">
                            <li className="rounded-xl bg-slate-50 p-4">
                                <strong className="text-slate-900">Botón solo con SVG:</strong>{' '}
                                proporciona aria-label explícito y un title/tooltip que identifique
                                la acción. El componente genera fallback a tooltip resuelto o
                                svgName.
                            </li>
                            <li className="rounded-xl bg-slate-50 p-4">
                                <strong className="text-slate-900">Loading:</strong> el botón se
                                deshabilita y aria-busy se activa; el spinner es aria-hidden.
                            </li>
                            <li className="rounded-xl bg-slate-50 p-4">
                                <strong className="text-slate-900">Formularios:</strong> el default
                                es type="button"; define type="submit" para enviar un form.
                            </li>
                            <li className="rounded-xl bg-slate-50 p-4">
                                <strong className="text-slate-900">CSS:</strong> las variantes usan
                                clases Tailwind y tokens del tema de la app. La app debe escanear
                                las fuentes de componentes y definir tokens como base-600, error,
                                success y accent.
                            </li>
                        </ul>
                        <div className="mt-6 rounded-xl border border-cyan-200 bg-cyan-50 p-4 text-sm leading-6 text-cyan-950">
                            <strong>API correcta:</strong> este Button importa el SVG interno y
                            expone <code>svgName</code>, <code>svgPosition</code>,{' '}
                            <code>svgSize</code>, <code>svgFill</code>, <code>svgHoverFill</code> y{' '}
                            <code>tooltip</code>. No usa las props <code>icon</code>/
                            <code>iconPosition</code> de <code>@tdi/ui-components</code>.
                        </div>
                    </Section>
                    <footer className="border-t border-slate-200 py-7 text-xs text-slate-500">
                        Fuente: src/components/Button, models/components/button, components/Svg y
                        usos existentes en Navbar, FormLogin y ReprintLabelsModal.
                    </footer>
                </article>
            </div>
        </main>
    );
};
