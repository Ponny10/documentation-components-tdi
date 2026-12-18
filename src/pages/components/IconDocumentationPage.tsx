import { Icon } from '../../project/src/components/Icon';
import { CodePreview } from '@components/CodePreview';

const props = [
    ['src', 'string', 'Requerido', 'URL o ruta de la imagen que se asigna al atributo src del elemento img. Puede ser una ruta pública, una URL remota o una ruta importada como asset.'],
    ['alt', 'string', "''", 'Texto alternativo del elemento img. Usa una descripción breve si la imagen aporta información; deja la cadena vacía si es decorativa.'],
    ['className', 'string', "''", 'Clases CSS añadidas después de la clase size-4 predeterminada. Pueden cambiar el tamaño y la disposición.'],
    ['styles', 'React.CSSProperties', '—', 'Estilos en línea aplicados directamente al elemento img.'],
] as const;

function Section({ id, number, title, description, children }: { id: string; number: string; title: string; description?: string; children: React.ReactNode }) {
    return (
        <section id={id} className="scroll-mt-8 border-t border-slate-200 py-12 dark:border-slate-800">
            <p className="text-xs font-bold uppercase tracking-[.18em] text-cyan-700 dark:text-cyan-400">{number} · Icon</p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 dark:text-white">{title}</h2>
            {description && <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600 dark:text-slate-300">{description}</p>}
            <div className="mt-7">{children}</div>
        </section>
    );
}

export const IconDocumentationPage = () => (
    <main className="min-h-screen bg-[#f5f8fa] text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
        <div className="mx-auto grid max-w-[1600px] gap-8 px-5 py-10 lg:grid-cols-[minmax(0,1fr)_220px] lg:px-8 xl:gap-10">
            <article className="min-w-0 rounded-3xl border border-slate-200 bg-white px-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 md:px-10">
                <header id="top" className="py-12">
                    <div className="flex flex-wrap gap-2">
                        <span className="rounded-full bg-cyan-50 px-3 py-1 text-xs font-semibold text-cyan-800 dark:bg-cyan-950 dark:text-cyan-200">@tdi/ui-components</span>
                        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">components/Icon</span>
                    </div>
                    <h1 className="mt-5 text-4xl font-black tracking-tight">Icon</h1>
                    <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-600 dark:text-slate-300">Componente para mostrar una imagen como icono. Proporciona una ruta, texto alternativo opcional y clases o estilos para ajustar su presentación.</p>
                    <div className="mt-7 flex flex-wrap items-center gap-6 rounded-2xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-950">
                        <div className="flex items-center gap-3"><Icon src="/tdi_icon.jpg" alt="Ejemplo de imagen" className="size-10 rounded-md object-contain" /><span className="text-sm">Icono con tamaño personalizado</span></div>
                        <div className="flex items-center gap-3"><Icon src="/tdi_icon.jpg" alt="" className="size-6 opacity-60" /><span className="text-sm">Imagen decorativa con alt vacío</span></div>
                    </div>
                </header>

                <Section id="import" number="01" title="Importación" description="Importa Icon desde el paquete y pásale una ruta pública o una imagen importada como src.">
                    <CodePreview label="Icon · importación y uso" preview={<Icon src="/tdi_icon.jpg" alt="Imagen de ejemplo" className="size-12 rounded-md object-contain" />}>
                        {`import { Icon } from '@tdi/ui-components';\n\nexport function Example() {\n  return (\n    <Icon\n      src="/tdi_icon.jpg"\n      alt="Imagen de ejemplo"\n      className="size-12 object-contain"\n    />\n  );\n}`}
                    </CodePreview>
                </Section>

                <Section id="overview" number="02" title="Descripción" description="Icon renderiza un elemento img con src, alt, className y style. No añade un contenedor ni transforma una imagen SVG en un componente SVG inline.">
                    <div className="grid gap-4 sm:grid-cols-3">
                        {[
                            ['Imagen HTML', 'El resultado es un elemento img y conserva el comportamiento estándar del navegador.'],
                            ['Tamaño base', 'La clase size-4 se aplica siempre; puedes reemplazar sus dimensiones con utilidades adicionales.'],
                            ['Contenido accesible', 'alt es vacío por defecto. Añade una descripción útil cuando la imagen transmita información.'],
                        ].map(([title, description]) => <div key={title} className="rounded-2xl border border-slate-200 p-5 dark:border-slate-800"><h3 className="font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{description}</p></div>)}
                    </div>
                </Section>

                <Section id="examples" number="03" title="Formas de uso" description="Los ejemplos usan una imagen de placeholder pública del proyecto para mostrar las opciones de tamaño y estilo.">
                    <div className="grid gap-6 xl:grid-cols-2">
                        <div className="space-y-4 rounded-2xl border border-slate-200 p-5 dark:border-slate-800">
                            <h3 className="font-semibold">Uso mínimo</h3>
                            <Icon src="/tdi_icon.jpg" alt="Imagen de ejemplo" />
                            <CodePreview label="src requerido">{`<Icon src="/tdi_icon.jpg" />`}</CodePreview>
                            <p className="text-xs leading-5 text-slate-500 dark:text-slate-400">alt vacío es el valor predeterminado.</p>
                        </div>
                        <div className="space-y-4 rounded-2xl border border-slate-200 p-5 dark:border-slate-800">
                            <h3 className="font-semibold">Tamaño y ajuste de imagen</h3>
                            <Icon src="/tdi_icon.jpg" alt="Imagen de ejemplo" className="size-12 rounded-lg bg-slate-100 p-1 object-contain dark:bg-slate-800" />
                            <CodePreview label="className" preview={<Icon src="/tdi_icon.jpg" alt="Imagen de ejemplo" className="size-12 rounded-lg bg-slate-100 p-1 object-contain dark:bg-slate-800" />}>{`<Icon\n  src="/tdi_icon.jpg"\n  alt="Imagen de ejemplo"\n  className="size-12 rounded-lg bg-slate-100 p-1 object-contain"\n/>`}</CodePreview>
                        </div>
                        <div className="space-y-4 rounded-2xl border border-slate-200 p-5 dark:border-slate-800">
                            <h3 className="font-semibold">Estilos en línea</h3>
                            <Icon src="/tdi_icon.jpg" alt="Imagen con estilo en línea" styles={{ width: 56, height: 40, objectFit: 'contain', borderRadius: 8, backgroundColor: '#e2e8f0' }} />
                            <CodePreview label="styles">{`<Icon\n  src="/tdi_icon.jpg"\n  alt="Imagen con estilo en línea"\n  styles={{\n    width: 56,\n    height: 40,\n    objectFit: 'contain',\n    borderRadius: 8,\n  }}\n/>`}</CodePreview>
                        </div>
                        <div className="space-y-4 rounded-2xl border border-slate-200 p-5 dark:border-slate-800">
                            <h3 className="font-semibold">Imagen decorativa</h3>
                            <div className="flex items-center gap-2"><Icon src="/tdi_icon.jpg" alt="" className="size-6 opacity-60" /><span className="text-sm">Estado disponible</span></div>
                            <CodePreview label="alt vacío">{`<Icon src={statusImage} alt="" aria-hidden="true" />`}</CodePreview>
                            <p className="text-xs leading-5 text-slate-500 dark:text-slate-400">El componente no tipa atributos adicionales como aria-hidden; este ejemplo ilustra el patrón de imagen decorativa con alt vacío, y puedes envolverlo o extenderlo si necesitas atributos ARIA.</p>
                        </div>
                        <div className="space-y-4 rounded-2xl border border-slate-200 p-5 dark:border-slate-800">
                            <h3 className="font-semibold">Ruta de asset importado</h3>
                            <Icon src="/tdi_icon.jpg" alt="Logo de sucursal" className="size-10 object-contain" />
                            <CodePreview label="Asset local">{`import branchLogo from './assets/branch-logo.png';\n\n<Icon src={branchLogo} alt="Logo de sucursal" />`}</CodePreview>
                            <p className="text-xs leading-5 text-slate-500 dark:text-slate-400">También puedes pasar una ruta pública, como <code>/assets/logo.png</code>, o una URL remota válida.</p>
                        </div>
                    </div>
                </Section>

                <Section id="props" number="04" title="Referencia de props" description="Las props están definidas en _IconProps del proyecto.">
                    <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
                        <table className="w-full min-w-[760px] text-left text-sm">
                            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500 dark:bg-slate-800 dark:text-slate-400"><tr><th className="px-4 py-3">Prop</th><th className="px-4 py-3">Tipo</th><th className="px-4 py-3">Default</th><th className="px-4 py-3">Descripción</th></tr></thead>
                            <tbody>{props.map(([name, type, defaultValue, description]) => <tr key={name} className="border-t border-slate-100 align-top dark:border-slate-800"><td className="px-4 py-3 font-mono text-xs font-semibold text-cyan-800 dark:text-cyan-300">{name}</td><td className="px-4 py-3 font-mono text-xs text-slate-600 dark:text-slate-300">{type}</td><td className="px-4 py-3 font-mono text-xs text-slate-600 dark:text-slate-300">{defaultValue}</td><td className="px-4 py-3 leading-6 text-slate-600 dark:text-slate-300">{description}</td></tr>)}</tbody>
                        </table>
                    </div>
                </Section>

                <Section id="accessibility" number="05" title="Accesibilidad y notas">
                    <ul className="space-y-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
                        <li className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60"><strong className="text-slate-900 dark:text-slate-100">Texto alternativo:</strong> proporciona alt descriptivo para imágenes informativas. Para imágenes decorativas utiliza alt="".</li>
                        <li className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60"><strong className="text-slate-900 dark:text-slate-100">Íconos interactivos:</strong> si la imagen comunica la acción de un botón, agrega el nombre accesible al botón que la envuelve y marca la imagen como decorativa.</li>
                        <li className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60"><strong className="text-slate-900 dark:text-slate-100">Carga de imagen:</strong> Icon no implementa placeholder, fallback, lazy loading ni manejo de errores; usa una URL válida y controla esos comportamientos en el consumidor si son necesarios.</li>
                        <li className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60"><strong className="text-slate-900 dark:text-slate-100">API acotada:</strong> solo se exponen alt, className, src y styles; atributos como loading, width y height se pueden aproximar con estilos, pero no forman parte del tipo _IconProps.</li>
                    </ul>
                    <div className="mt-5 rounded-xl border border-cyan-200 bg-cyan-50 p-4 text-sm leading-6 text-cyan-950 dark:border-cyan-900 dark:bg-cyan-950/40 dark:text-cyan-100"><strong>Importante:</strong> aunque el nombre es Icon, el componente recibe una fuente de imagen en src. Para iconos vectoriales inline del catálogo de la aplicación, consulta el componente Svg.</div>
                </Section>

                <footer className="border-t border-slate-200 py-7 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">Fuente: src/project/src/components/Icon/index.tsx, src/project/src/models/components/icon.ts y usos en Navbar y Modal.</footer>
            </article>

            <aside className="order-first lg:order-none lg:sticky lg:top-8 lg:h-fit">
                <p className="text-sm font-extrabold tracking-tight">TDI <span className="text-cyan-700 dark:text-cyan-400">/ Componentes</span></p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Componentes interno</p>
                <nav className="mt-8 flex gap-2 overflow-x-auto lg:flex-col" aria-label="Secciones">
                    {[
                        ['import', 'Importación'],
                        ['overview', 'Descripción'],
                        ['examples', 'Ejemplos'],
                        ['props', 'Props'],
                        ['accessibility', 'Accesibilidad'],
                    ].map(([id, label]) => <a key={id} href={`#${id}`} className="whitespace-nowrap rounded-lg px-3 py-2 text-sm text-slate-600 hover:bg-white hover:text-cyan-800 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-cyan-300">{label}</a>)}
                </nav>
            </aside>
        </div>
    </main>
);


