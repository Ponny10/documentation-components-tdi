import { Image } from '../../project/src/components/Image';
import { CodePreview } from '@components/CodePreview';

const props = [
    ['src', 'string', 'Requerido', 'URL o ruta de la imagen, asignada al atributo src del elemento img. Puede ser una ruta pública, URL remota o asset importado.'],
    ['alt', 'string', "''", 'Texto alternativo de la imagen. Usa una descripción cuando la imagen aporte información y una cadena vacía si es decorativa.'],
    ['className', 'string', "''", 'Clases CSS personalizadas. Si no incluyen una clase w-* o size-*, se agrega w-44. Si no incluyen h-* o size-*, se agrega h-36.'],
    ['styles', 'React.CSSProperties', '—', 'Estilos en línea aplicados directamente al elemento img.'],
] as const;

function Section({ id, number, title, description, children }: { id: string; number: string; title: string; description?: string; children: React.ReactNode }) {
    return (
        <section id={id} className="scroll-mt-8 border-t border-slate-200 py-12 dark:border-slate-800">
            <p className="text-xs font-bold uppercase tracking-[.18em] text-cyan-700 dark:text-cyan-400">{number} · Image</p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 dark:text-white">{title}</h2>
            {description && <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600 dark:text-slate-300">{description}</p>}
            <div className="mt-7">{children}</div>
        </section>
    );
}

export const ImageDocumentationPage = () => (
    <main className="min-h-screen bg-[#f5f8fa] text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
        <div className="mx-auto grid max-w-[1600px] gap-8 px-5 py-10 lg:grid-cols-[minmax(0,1fr)_220px] lg:px-8 xl:gap-10">
            <article className="min-w-0 rounded-3xl border border-slate-200 bg-white px-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 md:px-10">
                <header id="top" className="py-12">
                    <div className="flex flex-wrap gap-2">
                        <span className="rounded-full bg-cyan-50 px-3 py-1 text-xs font-semibold text-cyan-800 dark:bg-cyan-950 dark:text-cyan-200">@tdi/ui-components</span>
                        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">components/Image</span>
                    </div>
                    <h1 className="mt-5 text-4xl font-black tracking-tight">Image</h1>
                    <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-600 dark:text-slate-300">Componente para renderizar imágenes con un tamaño base de 176 × 144 px, ajustable mediante clases CSS o estilos en línea.</p>
                    <div className="mt-7 flex flex-wrap items-center gap-6 rounded-2xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-950">
                        <Image src="/tdi_img.png" alt="Imagen TDI" />
                        <span className="text-sm text-slate-600 dark:text-slate-300">Tamaño predeterminado: w-44 h-36</span>
                    </div>
                </header>

                <Section id="import" number="01" title="Importación" description="Importa Image como exportación nombrada desde el paquete y pasa la fuente en src.">
                    <CodePreview label="Image · importación y uso" preview={<Image src="/tdi_img.png" alt="Imagen TDI" className="size-24 object-contain" />}>
                        {`import { Image } from '@tdi/ui-components';\n\nexport function Example() {\n  return (\n    <Image\n      src="/tdi_img.png"\n      alt="Imagen TDI"\n      className="size-24 object-contain"\n    />\n  );\n}`}
                    </CodePreview>
                </Section>

                <Section id="overview" number="02" title="Descripción" description="Image renderiza un elemento HTML img. Añade dimensiones predeterminadas de forma independiente: w-44 si className no declara ancho y h-36 si className no declara alto.">
                    <div className="grid gap-4 sm:grid-cols-3">
                        {[
                            ['Ancho base', 'w-44 (11rem / 176px), excepto cuando className contiene una clase w-* o size-*.'],
                            ['Alto base', 'h-36 (9rem / 144px), excepto cuando className contiene una clase h-* o size-*.'],
                            ['Control independiente', 'Puedes personalizar solo el ancho o el alto; la dimensión no configurada conserva su default.'],
                        ].map(([title, description]) => <div key={title} className="rounded-2xl border border-slate-200 p-5 dark:border-slate-800"><h3 className="font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{description}</p></div>)}
                    </div>
                </Section>

                <Section id="examples" number="03" title="Tamaños y usos" description="El favicon visual del proyecto sirve como ejemplo de imagen para mostrar cómo las clases modifican el tamaño calculado.">
                    <div className="grid gap-6 xl:grid-cols-2">
                        <div className="space-y-4 rounded-2xl border border-slate-200 p-5 dark:border-slate-800">
                            <h3 className="font-semibold">Tamaño predeterminado</h3>
                            <Image src="/tdi_img.png" alt="Imagen TDI" />
                            <CodePreview label="Default  w-44 h-36" preview={<Image src="/tdi_img.png" alt="Imagen TDI" />}>
                                {`<Image src="/tdi_img.png" alt="Imagen TDI" />`}
                            </CodePreview>
                        </div>
                        <div className="space-y-4 rounded-2xl border border-slate-200 p-5 dark:border-slate-800">
                            <h3 className="font-semibold">Mismo ancho y alto con size</h3>
                            <Image src="/tdi_img.png" alt="Imagen TDI" className="size-24 rounded-xl bg-slate-100 p-2 object-contain dark:bg-slate-800" />
                            <CodePreview label="size-24" preview={<Image src="/tdi_img.png" alt="Imagen TDI" className="size-24 rounded-xl bg-slate-100 p-2 object-contain dark:bg-slate-800" />}>
                                {`<Image\n  src="/tdi_img.png"\n  alt="Imagen TDI"\n  className="size-24 rounded-xl object-contain"\n/>`}
                            </CodePreview>
                            <p className="text-xs leading-5 text-slate-500 dark:text-slate-400">size-24 satisface la detección de ancho y alto, así que no se agregan w-44 ni h-36.</p>
                        </div>
                        <div className="space-y-4 rounded-2xl border border-slate-200 p-5 dark:border-slate-800">
                            <h3 className="font-semibold">Solo ancho personalizado</h3>
                            <Image src="/tdi_img.png" alt="Imagen TDI" className="w-28 object-contain" />
                            <CodePreview label="w-28">{`<Image src="/tdi_img.png" alt="Imagen TDI" className="w-28 object-contain" />`}</CodePreview>
                            <p className="text-xs leading-5 text-slate-500 dark:text-slate-400">El componente conserva h-36 porque className no declara h-* ni size-*.</p>
                        </div>
                        <div className="space-y-4 rounded-2xl border border-slate-200 p-5 dark:border-slate-800">
                            <h3 className="font-semibold">Solo alto personalizado</h3>
                            <Image src="/tdi_img.png" alt="Imagen TDI" className="h-20 object-contain" />
                            <CodePreview label="h-20">{`<Image src="/tdi_img.png" alt="Imagen TDI" className="h-20 object-contain" />`}</CodePreview>
                            <p className="text-xs leading-5 text-slate-500 dark:text-slate-400">El componente conserva w-44 porque className no declara w-* ni size-*.</p>
                        </div>
                        <div className="space-y-4 rounded-2xl border border-slate-200 p-5 dark:border-slate-800">
                            <h3 className="font-semibold">Estilos en línea</h3>
                            <Image src="/tdi_img.png" alt="Imagen TDI" styles={{ width: 120, height: 80, objectFit: 'contain', backgroundColor: '#f1f5f9', borderRadius: 8 }} />
                            <CodePreview label="styles">{`<Image\n  src="/tdi_img.png"\n  alt="Imagen TDI"\n  styles={{\n    width: 120,\n    height: 80,\n    objectFit: 'contain',\n    borderRadius: 8,\n  }}\n/>`}</CodePreview>
                            <p className="text-xs leading-5 text-slate-500 dark:text-slate-400">El style en línea se aplica después de las clases y tiene prioridad CSS sobre ellas.</p>
                        </div>
                    </div>
                </Section>

                <Section id="sizing" number="04" title="Cómo detecta las clases de tamaño" description="Image busca tokens separados por espacios en className. La búsqueda de ancho reconoce prefijos w- y size-; la de alto, h- y size-.">
                    <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
                        <table className="w-full min-w-[760px] text-left text-sm">
                            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500 dark:bg-slate-800 dark:text-slate-400"><tr><th className="px-4 py-3">className</th><th className="px-4 py-3">Ancho resultante</th><th className="px-4 py-3">Alto resultante</th></tr></thead>
                            <tbody>{[
                                ['(vacío)', 'w-44', 'h-36'],
                                ['w-64', 'w-64', 'h-36'],
                                ['h-48', 'w-44', 'h-48'],
                                ['size-20', 'size-20', 'size-20'],
                                ['w-full h-auto', 'w-full', 'h-auto'],
                            ].map(([classes, width, height]) => <tr key={classes} className="border-t border-slate-100 align-top dark:border-slate-800"><td className="px-4 py-3 font-mono text-xs font-semibold text-cyan-800 dark:text-cyan-300">{classes}</td><td className="px-4 py-3 font-mono text-xs text-slate-600 dark:text-slate-300">{width}</td><td className="px-4 py-3 font-mono text-xs text-slate-600 dark:text-slate-300">{height}</td></tr>)}</tbody>
                        </table>
                    </div>
                    <p className="mt-4 text-sm leading-6 text-slate-600 dark:text-slate-300">La expresión regular comprueba prefijos como w- y h-; no valida si la utilidad es válida para Tailwind ni interpreta valores arbitrary más allá de ese prefijo.</p>
                </Section>

                <Section id="props" number="05" title="Referencia de props">
                    <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
                        <table className="w-full min-w-[760px] text-left text-sm">
                            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500 dark:bg-slate-800 dark:text-slate-400"><tr><th className="px-4 py-3">Prop</th><th className="px-4 py-3">Tipo</th><th className="px-4 py-3">Default</th><th className="px-4 py-3">Descripción</th></tr></thead>
                            <tbody>{props.map(([name, type, defaultValue, description]) => <tr key={name} className="border-t border-slate-100 align-top dark:border-slate-800"><td className="px-4 py-3 font-mono text-xs font-semibold text-cyan-800 dark:text-cyan-300">{name}</td><td className="px-4 py-3 font-mono text-xs text-slate-600 dark:text-slate-300">{type}</td><td className="px-4 py-3 font-mono text-xs text-slate-600 dark:text-slate-300">{defaultValue}</td><td className="px-4 py-3 leading-6 text-slate-600 dark:text-slate-300">{description}</td></tr>)}</tbody>
                        </table>
                    </div>
                </Section>

                <Section id="accessibility" number="06" title="Accesibilidad y notas">
                    <ul className="space-y-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
                        <li className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60"><strong className="text-slate-900 dark:text-slate-100">Texto alternativo:</strong> usa alt descriptivo para imágenes informativas y alt vacío para las decorativas.</li>
                        <li className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60"><strong className="text-slate-900 dark:text-slate-100">Ajuste de contenido:</strong> object-contain mantiene toda la imagen visible; object-cover llena el recuadro recortando lo que sobresale.</li>
                        <li className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60"><strong className="text-slate-900 dark:text-slate-100">Responsividad:</strong> agrega utilidades responsive en className para ajustar dimensiones, por ejemplo w-32 md:w-48.</li>
                        <li className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60"><strong className="text-slate-900 dark:text-slate-100">API acotada:</strong> Image solo declara alt, className, src y styles; props como loading, width y height no forman parte de su tipo.</li>
                    </ul>
                    <div className="mt-5 rounded-xl border border-cyan-200 bg-cyan-50 p-4 text-sm leading-6 text-cyan-950 dark:border-cyan-900 dark:bg-cyan-950/40 dark:text-cyan-100"><strong>Diferencia con Icon:</strong> Icon usa dimensiones base size-4; Image usa defaults rectangulares w-44 y h-36 con detección independiente.</div>
                </Section>

                <footer className="border-t border-slate-200 py-7 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">Fuente: src/project/src/components/Image/index.tsx y _IconProps en src/project/src/models/components/icon.ts; patrón de tamaños contrastado con Icon.</footer>
            </article>

            <aside className="order-first lg:order-none lg:sticky lg:top-8 lg:h-fit">
                <p className="text-sm font-extrabold tracking-tight">TDI <span className="text-cyan-700 dark:text-cyan-400">/ Componentes</span></p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Componentes interno</p>
                <nav className="mt-8 flex gap-2 overflow-x-auto lg:flex-col" aria-label="Secciones">
                    {[
                        ['import', 'Importación'],
                        ['overview', 'Descripción'],
                        ['examples', 'Ejemplos'],
                        ['sizing', 'Tamaños'],
                        ['props', 'Props'],
                        ['accessibility', 'Accesibilidad'],
                    ].map(([id, label]) => <a key={id} href={`#${id}`} className="whitespace-nowrap rounded-lg px-3 py-2 text-sm text-slate-600 hover:bg-white hover:text-cyan-800 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-cyan-300">{label}</a>)}
                </nav>
            </aside>
        </div>
    </main>
);

