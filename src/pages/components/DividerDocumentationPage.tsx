import { Divider } from '../../project/src/components/Divider';
import { CodePreview } from '@components/CodePreview';

const props = [
    ['className', 'string', "''", 'Clases CSS agregadas a las clases base rounded-full, bg-base-200 y border-base-200. También puede controlar márgenes, grosor, ancho y otros estilos mediante utilidades CSS.'],
    ['styles', 'React.CSSProperties', '—', 'Estilos en línea aplicados directamente al elemento hr.'],
] as const;

function Section({ id, number, title, description, children }: { id: string; number: string; title: string; description?: string; children: React.ReactNode }) {
    return (
        <section id={id} className="scroll-mt-8 border-t border-slate-200 py-12 dark:border-slate-800">
            <p className="text-xs font-bold uppercase tracking-[.18em] text-cyan-700 dark:text-cyan-400">{number} · Divider</p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 dark:text-white">{title}</h2>
            {description && <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600 dark:text-slate-300">{description}</p>}
            <div className="mt-7">{children}</div>
        </section>
    );
}

export const DividerDocumentationPage = () => (
    <main className="min-h-screen bg-[#f5f8fa] text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
        <div className="mx-auto grid max-w-[1600px] gap-8 px-5 py-10 lg:grid-cols-[minmax(0,1fr)_220px] lg:px-8 xl:gap-10">
            <article className="min-w-0 rounded-3xl border border-slate-200 bg-white px-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 md:px-10">
                <header id="top" className="py-12">
                    <div className="flex flex-wrap gap-2">
                        <span className="rounded-full bg-cyan-50 px-3 py-1 text-xs font-semibold text-cyan-800 dark:bg-cyan-950 dark:text-cyan-200">@tdi/ui-components</span>
                        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">components/Divider</span>
                    </div>
                    <h1 className="mt-5 text-4xl font-black tracking-tight">Divider</h1>
                    <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-600 dark:text-slate-300">Separador horizontal basado en el elemento HTML <code>hr</code>. Usa el color de borde del tema y permite ajustar espaciado, ancho y apariencia mediante clases o estilos en línea.</p>
                    <div className="mt-7 rounded-2xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-950">
                        <p className="text-sm font-medium">Contenido antes del separador</p>
                        <Divider />
                        <p className="text-sm font-medium">Contenido después del separador</p>
                    </div>
                </header>

                <Section id="import" number="01" title="Importación" description="Importa Divider como exportación nombrada desde el paquete de componentes y colócalo entre bloques de contenido.">
                    <CodePreview label="Divider · importación y uso" preview={<div className="max-w-md"><p className="text-sm">Sección A</p><Divider className="my-3" /><p className="text-sm">Sección B</p></div>}>
                        {`import { Divider } from '@tdi/ui-components';\n\nexport function Example() {\n  return (\n    <>\n      <p>Sección A</p>\n      <Divider className="my-3" />\n      <p>Sección B</p>\n    </>\n  );\n}`}
                    </CodePreview>
                </Section>

                <Section id="overview" number="02" title="Descripción" description="Divider representa una división temática entre contenidos mediante hr. No recibe contenido hijo ni orientación configurable; el componente siempre renderiza una línea horizontal.">
                    <div className="grid gap-4 sm:grid-cols-3">
                        {[
                            ['Elemento semántico', 'Renderiza un hr que comunica una separación entre bloques de contenido.'],
                            ['Estilo base', 'Aplica rounded-full, bg-base-200 y border-base-200 del sistema visual.'],
                            ['Margen superior', 'Añade mt-1 por defecto, salvo que className ya incluya una utilidad mt o my.'],
                        ].map(([title, description]) => <div key={title} className="rounded-2xl border border-slate-200 p-5 dark:border-slate-800"><h3 className="font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{description}</p></div>)}
                    </div>
                </Section>

                <Section id="examples" number="03" title="Formas de uso" description="Ajusta principalmente el espaciado con className. También puedes usar estilos CSS directamente a través de styles.">
                    <div className="grid gap-6 xl:grid-cols-2">
                        <div className="space-y-4 rounded-2xl border border-slate-200 p-5 dark:border-slate-800">
                            <h3 className="font-semibold">Separación predeterminada</h3>
                            <div className="rounded-lg bg-slate-50 p-4 dark:bg-slate-800/60"><p className="text-sm">Encabezado del bloque</p><Divider /><p className="text-sm">Contenido del bloque</p></div>
                            <CodePreview label="Uso básico" preview={<div><p>Encabezado del bloque</p><Divider /><p>Contenido del bloque</p></div>}>{`<Divider />`}</CodePreview>
                            <p className="text-xs leading-5 text-slate-500 dark:text-slate-400">Incluye mt-1 automáticamente porque no se especificó margen vertical o superior.</p>
                        </div>
                        <div className="space-y-4 rounded-2xl border border-slate-200 p-5 dark:border-slate-800">
                            <h3 className="font-semibold">Márgenes verticales</h3>
                            <div className="rounded-lg bg-slate-50 p-4 dark:bg-slate-800/60"><p className="text-sm">Sección superior</p><Divider className="my-4" /><p className="text-sm">Sección inferior</p></div>
                            <CodePreview label="Espacio arriba y abajo" preview={<div><p>Sección superior</p><Divider className="my-4" /><p>Sección inferior</p></div>}>{`<Divider className="my-4" />`}</CodePreview>
                            <p className="text-xs leading-5 text-slate-500 dark:text-slate-400">my-4 incluye margen superior, así que el componente no añade mt-1.</p>
                        </div>
                        <div className="space-y-4 rounded-2xl border border-slate-200 p-5 dark:border-slate-800">
                            <h3 className="font-semibold">Solo margen inferior</h3>
                            <div className="rounded-lg bg-slate-50 p-4 dark:bg-slate-800/60"><p className="text-sm">Título de sección</p><Divider className="mb-4" /><p className="text-sm">Descripción de la sección</p></div>
                            <CodePreview label="Margen inferior" preview={<div><p>Título de sección</p><Divider className="mb-4" /><p>Descripción de la sección</p></div>}>{`<Divider className="mb-4" />`}</CodePreview>
                            <p className="text-xs leading-5 text-slate-500 dark:text-slate-400">La detección interna solo considera mt y my, por lo que mb-4 se combina con el mt-1 predeterminado.</p>
                        </div>
                        <div className="space-y-4 rounded-2xl border border-slate-200 p-5 dark:border-slate-800">
                            <h3 className="font-semibold">Ancho y grosor personalizados</h3>
                            <div className="rounded-lg bg-slate-50 p-4 dark:bg-slate-800/60"><p className="text-sm">Línea centrada</p><Divider className="mx-auto my-3 h-1 w-1/2" /></div>
                            <CodePreview label="Utilidades de tamaño" preview={<div><p>Línea centrada</p><Divider className="mx-auto my-3 h-1 w-1/2" /></div>}>{`<Divider className="mx-auto my-3 h-1 w-1/2" />`}</CodePreview>
                        </div>
                        <div className="space-y-4 rounded-2xl border border-slate-200 p-5 dark:border-slate-800">
                            <h3 className="font-semibold">Estilos en línea</h3>
                            <div className="rounded-lg bg-slate-50 p-4 dark:bg-slate-800/60"><p className="text-sm">Separador con color personalizado</p><Divider className="my-3" styles={{ backgroundColor: '#7c3aed', borderColor: '#7c3aed', height: 2 }} /></div>
                            <CodePreview label="Prop styles" preview={<div><p>Separador con color personalizado</p><Divider className="my-3" styles={{ backgroundColor: '#7c3aed', borderColor: '#7c3aed', height: 2 }} /></div>}>{`<Divider\n  className="my-3"\n  styles={{\n    backgroundColor: '#7c3aed',\n    borderColor: '#7c3aed',\n    height: 2,\n  }}\n/>`}</CodePreview>
                        </div>
                    </div>
                </Section>

                <Section id="behavior" number="04" title="Comportamiento de clases" description="El componente revisa className con una expresión regular para detectar clases de margen superior o vertical y evitar agregar su mt-1 predeterminado.">
                    <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
                        <table className="w-full min-w-[720px] text-left text-sm">
                            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500 dark:bg-slate-800 dark:text-slate-400"><tr><th className="px-4 py-3">className</th><th className="px-4 py-3">Margen automático</th><th className="px-4 py-3">Razón</th></tr></thead>
                            <tbody>
                                {[
                                    ['(vacío)', 'mt-1', 'No se detecta mt o my.'],
                                    ['mt-0', 'No agrega mt-1', 'Tiene margen superior explícito.'],
                                    ['my-4', 'No agrega mt-1', 'my incluye margen superior.'],
                                    ['mb-4', 'mt-1', 'mb no es parte del patrón detectado.'],
                                    ['-mt-2', 'No agrega mt-1', 'También detecta margen superior negativo.'],
                                ].map(([className, margin, reason]) => <tr key={className} className="border-t border-slate-100 align-top dark:border-slate-800"><td className="px-4 py-3 font-mono text-xs font-semibold text-cyan-800 dark:text-cyan-300">{className}</td><td className="px-4 py-3 text-slate-600 dark:text-slate-300">{margin}</td><td className="px-4 py-3 text-slate-600 dark:text-slate-300">{reason}</td></tr>)}
                            </tbody>
                        </table>
                    </div>
                    <p className="mt-4 text-sm leading-6 text-slate-600 dark:text-slate-300">El detector contempla mt, my, sus formas negativas y la variante !. No detecta mx, mb, ni clases arbitrary que no sigan ese patrón.</p>
                </Section>

                <Section id="props" number="05" title="Referencia de props">
                    <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
                        <table className="w-full min-w-[700px] text-left text-sm">
                            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500 dark:bg-slate-800 dark:text-slate-400"><tr><th className="px-4 py-3">Prop</th><th className="px-4 py-3">Tipo</th><th className="px-4 py-3">Default</th><th className="px-4 py-3">Descripción</th></tr></thead>
                            <tbody>{props.map(([name, type, defaultValue, description]) => <tr key={name} className="border-t border-slate-100 align-top dark:border-slate-800"><td className="px-4 py-3 font-mono text-xs font-semibold text-cyan-800 dark:text-cyan-300">{name}</td><td className="px-4 py-3 font-mono text-xs text-slate-600 dark:text-slate-300">{type}</td><td className="px-4 py-3 font-mono text-xs text-slate-600 dark:text-slate-300">{defaultValue}</td><td className="px-4 py-3 leading-6 text-slate-600 dark:text-slate-300">{description}</td></tr>)}</tbody>
                        </table>
                    </div>
                    <div className="mt-5 rounded-xl border border-cyan-200 bg-cyan-50 p-4 text-sm leading-6 text-cyan-950 dark:border-cyan-900 dark:bg-cyan-950/40 dark:text-cyan-100"><strong>API compacta:</strong> Divider no expone props de orientación, contenido, id u otros atributos de hr. Su contrato se limita a className y styles.</div>
                </Section>

                <Section id="accessibility" number="06" title="Accesibilidad y notas">
                    <ul className="space-y-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
                        <li className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60"><strong className="text-slate-900 dark:text-slate-100">Semántica:</strong> hr comunica un cambio temático entre párrafos o secciones; úsalo donde esa separación tenga significado.</li>
                        <li className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60"><strong className="text-slate-900 dark:text-slate-100">Decoración visual:</strong> para una línea puramente decorativa sin significado temático, considera un borde en el contenedor en vez de un hr.</li>
                        <li className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60"><strong className="text-slate-900 dark:text-slate-100">Tema:</strong> el color base usa el token base-200; el modo oscuro depende de los tokens Tailwind del proyecto consumidor. Para personalizarlo, usa className o styles.</li>
                    </ul>
                </Section>

                <footer className="border-t border-slate-200 py-7 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">Fuente: src/project/src/components/Divider/index.tsx, src/project/src/models/components/divider.ts y usos en modales, encabezados y contenedores.</footer>
            </article>

            <aside className="order-first lg:order-none lg:sticky lg:top-8 lg:h-fit">
                <p className="text-sm font-extrabold tracking-tight">TDI <span className="text-cyan-700 dark:text-cyan-400">/ Componentes</span></p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Componentes interno</p>
                <nav className="mt-8 flex gap-2 overflow-x-auto lg:flex-col" aria-label="Secciones">
                    {[
                        ['import', 'Importación'],
                        ['overview', 'Descripción'],
                        ['examples', 'Ejemplos'],
                        ['behavior', 'Clases y margen'],
                        ['props', 'Props'],
                        ['accessibility', 'Accesibilidad'],
                    ].map(([id, label]) => <a key={id} href={`#${id}`} className="whitespace-nowrap rounded-lg px-3 py-2 text-sm text-slate-600 hover:bg-white hover:text-cyan-800 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-cyan-300">{label}</a>)}
                </nav>
            </aside>
        </div>
    </main>
);
