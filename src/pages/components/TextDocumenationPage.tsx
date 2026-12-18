import { Text } from '../../project/src/components/Text';
import { CodePreview } from '@components/CodePreview';

const props = [
    [
        'children',
        'ReactNode',
        '—',
        'Contenido entre etiquetas. Acepta texto, elementos y otros nodos de React. Si se proporciona, prevalece sobre text.',
    ],
    [
        'text',
        'string',
        '—',
        'Texto alternativo de contenido. Se muestra cuando children es null o undefined.',
    ],
    [
        'type',
        "'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span",
        "'p'",
        'Etiqueta HTML y estilo predefinido correspondiente, a menos que custom sea true.',
    ],
    [
        'custom',
        'boolean',
        'false',
        'Desactiva las clases visuales predefinidas para type. Úsalo para definir el aspecto con className o estilos.',
    ],
    [
        'className',
        'string',
        "''",
        'Clases CSS adicionales. Se agregan junto a las clases predefinidas; con custom=true son las únicas clases de clase.',
    ],
    [
        'styles',
        'CSSProperties',
        '—',
        'Objeto de estilos en línea. Se combina con las propiedades CSS directas y tiene prioridad si ambas definen la misma propiedad.',
    ],
    [
        'backgroundColor',
        "CSSProperties['backgroundColor']",
        '—',
        'Color de fondo pasado directamente al atributo style.',
    ],
    [
        'color',
        "CSSProperties['color']",
        '—',
        'Color del texto pasado directamente al atributo style.',
    ],
    ['fontFamily', "CSSProperties['fontFamily']", '—', 'Familia tipográfica CSS.'],
    [
        'fontSize',
        "CSSProperties['fontSize']",
        '—',
        'Tamaño de fuente CSS. Acepta valores CSS, por ejemplo 18 o "1.125rem".',
    ],
    [
        'fontWeight',
        "CSSProperties['fontWeight']",
        '—',
        'Grosor de fuente CSS, como 400, 600 o "bold".',
    ],
    [
        'margin / marginTop / marginRight / marginBottom / marginLeft',
        'CSSProperties',
        '—',
        'Márgenes CSS directos.',
    ],
    [
        'padding / paddingTop / paddingRight / paddingBottom / paddingLeft',
        'CSSProperties',
        '—',
        'Relleno CSS directo.',
    ],
    [
        'textAlign',
        "CSSProperties['textAlign']",
        '—',
        'Alineación de texto CSS, como left, center o right.',
    ],
    ['width', "CSSProperties['width']", '—', 'Ancho CSS del elemento.'],
] as const;

const types = [
    {
        tag: 'h1' as const,
        name: 'h1',
        style: 'text-5xl font-bold text-blue-700 dark:text-blue-300',
        use: 'Título principal de la página',
    },
    {
        tag: 'h2' as const,
        name: 'h2',
        style: 'text-4xl font-semibold text-blue-600 dark:text-blue-300',
        use: 'Encabezado de sección',
    },
    {
        tag: 'h3' as const,
        name: 'h3',
        style: 'text-3xl font-medium text-blue-500 dark:text-blue-300',
        use: 'Encabezado de subsección',
    },
    {
        tag: 'h4' as const,
        name: 'h4',
        style: 'text-2xl text-gray-800 dark:text-gray-200',
        use: 'Encabezado de nivel menor',
    },
    {
        tag: 'p' as const,
        name: 'p',
        style: 'text-base text-gray-700 dark:text-gray-300',
        use: 'Párrafo (predeterminado)',
    },
    {
        tag: 'span' as const,
        name: 'span',
        style: 'text-xs text-gray-600 dark:text-gray-400',
        use: 'Texto en línea y auxiliar',
    },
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
        <section
            id={id}
            className="scroll-mt-8 border-t border-slate-200 py-12 dark:border-slate-800">
            <p className="text-xs font-bold uppercase tracking-[.18em] text-cyan-700 dark:text-cyan-400">
                {number} · Text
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

export const TextDocumenationPage = () => (
    <main className="min-h-screen bg-[#f5f8fa] text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
        <div className="mx-auto grid max-w-[1600px] gap-8 px-5 py-10 lg:grid-cols-[minmax(0,1fr)_220px] lg:px-8 xl:gap-10">
            <article className="min-w-0 rounded-3xl border border-slate-200 bg-white px-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 md:px-10">
                <header id="top" className="py-12">
                    <div className="flex flex-wrap gap-2">
                        <span className="rounded-full bg-cyan-50 px-3 py-1 text-xs font-semibold text-cyan-800 dark:bg-cyan-950 dark:text-cyan-200">
                            @tdi/ui-components
                        </span>
                        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                            components/Text
                        </span>
                    </div>
                    <h1 className="mt-5 text-4xl font-black tracking-tight">Text</h1>
                    <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-600 dark:text-slate-300">
                        Componente tipográfico que renderiza una etiqueta semántica seleccionable y
                        aplica estilos de texto predeterminados. Permite personalizar clases y
                        estilos en línea.
                    </p>
                    <div className="mt-7 rounded-2xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950 p-6">
                        <Text type="h2" className="mb-2">
                            Encabezado de ejemplo
                        </Text>
                        <Text>Un párrafo con el estilo predeterminado del componente Text.</Text>
                    </div>
                </header>

                <Section
                    id="import"
                    number="01"
                    title="Importación"
                    description="Importa Text desde el paquete de componentes y úsalo en el JSX de tu aplicación.">
                    <CodePreview
                        label="Text · importación y uso"
                        preview={<Text type="h3">Hola desde Text</Text>}>
                        {`import { Text } from '@tdi/ui-components';\n\nexport function Example() {\n  return <Text type="h3">Hola desde Text</Text>;\n}`}
                    </CodePreview>
                </Section>

                <Section
                    id="overview"
                    number="02"
                    title="Descripción"
                    description="Text decide la etiqueta según type (p por defecto), toma el contenido de children o de text y combina las clases y estilos recibidos.">
                    <div className="grid gap-4 sm:grid-cols-3">
                        {[
                            [
                                'Etiqueta semántica',
                                'Elige entre h1, h2, h3, h4, p y span con la prop type.',
                            ],
                            [
                                'Contenido flexible',
                                'Pasa texto por la prop text o contenido React como children.',
                            ],
                            [
                                'Personalización',
                                'Usa custom con className, estilos CSS en línea o ambos.',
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
                    description="La página instancia el Text real de src/project para que puedas comparar el resultado con el fragmento de código.">
                    <div className="grid gap-6 xl:grid-cols-2">
                        <div className="space-y-4 rounded-2xl border border-slate-200 p-5 dark:border-slate-800">
                            <h3 className="font-semibold">Texto con children</h3>
                            <Text>El contenido se escribe entre las etiquetas.</Text>
                            <Code>{`<Text>El contenido se escribe entre las etiquetas.</Text>`}</Code>
                        </div>
                        <div className="space-y-4 rounded-2xl border border-slate-200 p-5 dark:border-slate-800">
                            <h3 className="font-semibold">Texto mediante prop</h3>
                            <Text text="Mensaje mostrado desde la prop text." />
                            <Code>{`<Text text="Mensaje mostrado desde la prop text." />`}</Code>
                        </div>
                        <div className="space-y-4 rounded-2xl border border-slate-200 p-5 dark:border-slate-800">
                            <h3 className="font-semibold">Etiqueta HTML explícita</h3>
                            <Text type="h3">Título de una sección</Text>
                            <Code>{`<Text type="h3">Título de una sección</Text>`}</Code>
                            <p className="text-xs leading-5 text-slate-500 dark:text-slate-400">
                                Con type omitido, la etiqueta renderizada es p.
                            </p>
                        </div>
                        <div className="space-y-4 rounded-2xl border border-slate-200 p-5 dark:border-slate-800">
                            <h3 className="font-semibold">Children prevalece sobre text</h3>
                            <Text text="Este texto queda reemplazado">
                                Se renderiza este children.
                            </Text>
                            <Code>{`<Text text="Este texto queda reemplazado">\n  Se renderiza este children.\n</Text>`}</Code>
                        </div>
                        <div className="space-y-4 rounded-2xl border border-slate-200 p-5 dark:border-slate-800">
                            <h3 className="font-semibold">Contenido React anidado</h3>
                            <Text>
                                Estado: <strong className="text-emerald-700">Listo</strong>
                            </Text>
                            <Code>{`<Text>\n  Estado: <strong>Listo</strong>\n</Text>`}</Code>
                        </div>
                        <div className="space-y-4 rounded-2xl border border-slate-200 p-5 dark:border-slate-800">
                            <h3 className="font-semibold">Elemento en línea</h3>
                            <Text type="span" text="Etiqueta auxiliar" />
                            <Code>{`<Text type="span" text="Etiqueta auxiliar" />`}</Code>
                        </div>
                    </div>
                </Section>

                <Section
                    id="types"
                    number="04"
                    title="Tipos de texto"
                    description="Cada tipo selecciona la etiqueta HTML del mismo nombre y su clase predeterminada de typeCustomMap.">
                    <div className="space-y-3">
                        {types.map(({ tag, name, style, use }) => (
                            <div
                                key={tag}
                                className="grid gap-3 rounded-xl border border-slate-200 p-4 dark:border-slate-800 sm:grid-cols-[1fr_1fr_2fr] sm:items-center">
                                <code className="text-sm font-semibold text-cyan-800 dark:text-cyan-300">
                                    type="{name}"
                                </code>
                                <span className="text-xs text-slate-500 dark:text-slate-400">
                                    {use}
                                </span>
                                <div>
                                    <Text type={tag}>Ejemplo de {name}</Text>
                                    <code className="mt-1 block text-xs text-slate-400 dark:text-slate-500">
                                        {style}
                                    </code>
                                </div>
                            </div>
                        ))}
                    </div>
                </Section>

                <Section
                    id="styles"
                    number="05"
                    title="Estilos predefinidos y personalizados"
                    description="Por defecto, las clases se toman de typeCustomMap. La prop custom omite esas clases, útil cuando quieres controlar por completo las clases del elemento.">
                    <div className="grid gap-6 xl:grid-cols-2">
                        <div className="space-y-4 rounded-2xl border border-slate-200 p-5 dark:border-slate-800">
                            <h3 className="font-semibold">
                                Clases predeterminadas más clases propias
                            </h3>
                            <Text type="h4" className="underline decoration-cyan-500">
                                Estilo base conservado
                            </Text>
                            <Code>{`<Text type="h4" className="underline decoration-cyan-500">\n  Estilo base conservado\n</Text>`}</Code>
                            <p className="text-xs leading-5 text-slate-500 dark:text-slate-400">
                                La clase de h4 y className se aplican juntas.
                            </p>
                        </div>
                        <div className="space-y-4 rounded-2xl border border-slate-200 p-5 dark:border-slate-800">
                            <h3 className="font-semibold">Control de clases con custom</h3>
                            <Text custom className="text-lg font-bold text-violet-700">
                                Estilo definido por quien usa el componente
                            </Text>
                            <Code>{`<Text custom className="text-lg font-bold text-violet-700">\n  Estilo definido por quien usa el componente\n</Text>`}</Code>
                        </div>
                        <div className="space-y-4 rounded-2xl border border-slate-200 p-5 dark:border-slate-800">
                            <h3 className="font-semibold">Estilos en styles</h3>
                            <Text
                                custom
                                styles={{
                                    color: '#047857',
                                    fontSize: '1.125rem',
                                    fontWeight: 600,
                                }}>
                                Color y tamaño desde un objeto CSS
                            </Text>
                            <Code>{`<Text custom styles={{ color: '#047857', fontSize: '1.125rem', fontWeight: 600 }}>\n  Color y tamaño desde un objeto CSS\n</Text>`}</Code>
                        </div>
                        <div className="space-y-4 rounded-2xl border border-slate-200 p-5 dark:border-slate-800">
                            <h3 className="font-semibold">Propiedades CSS directas y styles</h3>
                            <Text
                                custom
                                color="#7c3aed"
                                fontSize="1.125rem"
                                fontWeight={600}
                                styles={{
                                    textAlign: 'center',
                                    backgroundColor: '#f5f3ff',
                                    padding: '0.75rem',
                                    borderRadius: '0.5rem',
                                }}>
                                styles puede extender los estilos directos
                            </Text>
                            <Code>{`<Text\n  custom\n  color="#7c3aed"\n  fontSize="1.125rem"\n  fontWeight={600}\n  styles={{ textAlign: 'center', padding: '0.75rem' }}\n>\n  styles puede extender los estilos directos\n</Text>`}</Code>
                            <p className="text-xs leading-5 text-slate-500 dark:text-slate-400">
                                El componente combina primero los estilos directos y después styles.
                                Si ambos especifican la misma propiedad, gana styles.
                            </p>
                        </div>
                    </div>
                </Section>

                <Section
                    id="props"
                    number="06"
                    title="Referencia de props"
                    description="Las props CSS mostradas están declaradas en _TextProps y tipadas usando CSSProperties de React.">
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
                    <div className="mt-5 rounded-xl border border-cyan-200 bg-cyan-50 p-4 text-sm leading-6 text-cyan-950 dark:border-cyan-900 dark:bg-cyan-950/40 dark:text-cyan-100">
                        <strong>CSS directas incluidas:</strong> backgroundColor, color, fontFamily,
                        fontSize, fontWeight, margin y sus cuatro lados, padding y sus cuatro lados,
                        textAlign y width. Para cualquier otra propiedad CSS, puedes pasarla dentro
                        de <code>styles</code>.
                    </div>
                </Section>

                    <Section id="notes" number="07" title="Comportamiento y notas">
                    <ul className="space-y-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
                        <li className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60">
                            <strong className="text-slate-900 dark:text-slate-100">
                                Prioridad de contenido:
                            </strong>{' '}
                            se renderiza <code>children ?? text</code>; children vacío como null
                            permite mostrar el valor de text.
                        </li>
                        <li className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60">
                            <strong className="text-slate-900 dark:text-slate-100">Clases:</strong>{' '}
                            sin custom, la clase correspondiente a type se concatena antes de
                            className. Con custom, se omite la clase predeterminada.
                        </li>
                        <li className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60">
                            <strong className="text-slate-900 dark:text-slate-100">Estilos:</strong>{' '}
                            las propiedades CSS directas se combinan con styles; styles sobrescribe
                            valores duplicados.
                        </li>
                        <li className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60">
                            <strong className="text-slate-900 dark:text-slate-100">
                                Uso semántico:
                            </strong>{' '}
                            selecciona el nivel de encabezado según la estructura del contenido y
                            usa span para texto en línea.
                        </li>
                    </ul>
                </Section>

                <footer className="border-t border-slate-200 py-7 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                    Fuente: src/project/src/components/Text/index.tsx, typeCustom.ts y
                    src/project/src/models/components/text.ts. Ejemplos de integración consultados
                    en componentes y páginas del proyecto.
                </footer>
            </article>
            <aside className="order-first lg:order-0 lg:sticky lg:top-8 lg:h-fit">
                <p className="text-sm font-extrabold tracking-tight">
                    TDI <span className="text-cyan-700 dark:text-cyan-400">/ Componentes</span>
                </p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    Componentes interno
                </p>
                <nav className="mt-8 flex gap-2 overflow-x-auto lg:flex-col" aria-label="Secciones">
                    {[
                            ['import', 'Importación'],
                        ['overview', 'Descripción'],
                        ['examples', 'Ejemplos'],
                        ['types', 'Tipos de texto'],
                        ['styles', 'Estilos'],
                        ['props', 'Props'],
                        ['notes', 'Notas'],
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

