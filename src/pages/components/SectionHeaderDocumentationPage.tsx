import { CalendarDays, Search, X } from 'lucide-react';
import { CodePreview } from '@components/CodePreview';
import { Section } from '../../project/src/components/Section';

const props = [
    ['text', 'string', 'Requerido', 'Texto del encabezado, renderizado mediante el componente Text con estilos tipográficos propios.'],
    ['className', 'string', "''", 'Clases CSS adicionales para el contenedor. Permite ajustar altura, espaciado, ancho y disposición.'],
    ['styles', 'React.CSSProperties', '—', 'Estilos en línea aplicados al contenedor del encabezado.'],
    ['leftIcon', 'ReactNode', '—', 'Contenido React opcional antes del texto.'],
    ['rightIcon', 'ReactNode', '—', 'Contenido React opcional alineado al extremo derecho, por ejemplo acciones o iconos.'],
] as const;

function DocSection({ id, number, title, description, children }: { id: string; number: string; title: string; description?: string; children: React.ReactNode }) {
    return (
        <section id={id} className="scroll-mt-8 border-t border-slate-200 py-12 dark:border-slate-800">
            <p className="text-xs font-bold uppercase tracking-[.18em] text-cyan-700 dark:text-cyan-400">{number} · SectionHeader</p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 dark:text-white">{title}</h2>
            {description && <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600 dark:text-slate-300">{description}</p>}
            <div className="mt-7">{children}</div>
        </section>
    );
}

export const SectionHeaderDocumentationPage = () => (
    <main className="min-h-screen bg-[#f5f8fa] text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
        <div className="mx-auto grid max-w-[1600px] gap-8 px-5 py-10 lg:grid-cols-[minmax(0,1fr)_220px] lg:px-8 xl:gap-10">
            <article className="min-w-0 rounded-3xl border border-slate-200 bg-white px-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 md:px-10">
                <header id="top" className="py-12">
                    <div className="flex flex-wrap gap-2"><span className="rounded-full bg-cyan-50 px-3 py-1 text-xs font-semibold text-cyan-800 dark:bg-cyan-950 dark:text-cyan-200">@tdi/ui-components</span><span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">components/SectionHeader</span></div>
                    <h1 className="mt-5 text-4xl font-black tracking-tight">SectionHeader</h1>
                    <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-600 dark:text-slate-300">Encabezado compacto para identificar una sección y, si hace falta, mostrar iconos o acciones a sus lados. Hoy se implementa en el proyecto con el nombre Section.</p>
                    <div className="mt-7 rounded-2xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-950"><Section text="Datos del paciente" leftIcon={<CalendarDays size={14} />} rightIcon={<Search size={16} />} /></div>
                </header>

                <DocSection id="overview" number="01" title="Introducción" description="SectionHeader presenta un título en una barra horizontal de baja altura, con iconos opcionales a la izquierda y a la derecha.">
                    <div className="grid gap-4 sm:grid-cols-3">{[
                        ['Estructura compacta', 'El contenedor es flex, tiene altura base h-5, fondo base-100, esquinas suavemente redondeadas y texto pequeño.'],
                        ['Iconos flexibles', 'leftIcon y rightIcon aceptan cualquier ReactNode; pueden ser gráficos, botones u otros elementos.'],
                        ['Personalizable', 'className y styles permiten aumentar altura, cambiar espacios y adaptar su ancho.'],
                    ].map(([title, description]) => <div key={title} className="rounded-2xl border border-slate-200 p-5 dark:border-slate-800"><h3 className="font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{description}</p></div>)}</div>
                </DocSection>

                <DocSection id="import" number="02" title="Importación" description="El nombre público planeado es SectionHeader. Hasta que se renombre el componente fuente, la instancia de referencia se exporta como Section.">
                    <CodePreview label="SectionHeader · nombre público futuro" preview={<Section text="Título de sección" />}>
                        {`import { SectionHeader } from '@tdi/ui-components';\n\n<SectionHeader text="Datos del paciente" />`}
                    </CodePreview>
                    <p className="mt-3 text-xs leading-5 text-slate-500 dark:text-slate-400">La vista previa de esta página usa la implementación actual <code>Section</code>; el ejemplo de importación refleja el nombre <code>SectionHeader</code> previsto para la librería.</p>
                </DocSection>

                <DocSection id="examples" number="03" title="Formas de uso" description="Los ejemplos visuales instancian el componente Section actual de src/project.">
                    <div className="grid gap-6 xl:grid-cols-2">
                        <div className="space-y-4 rounded-2xl border border-slate-200 p-5 dark:border-slate-800"><h3 className="font-semibold">Encabezado básico</h3><Section text="Información general" /><CodePreview label="Solo título" preview={<Section text="Información general" />}>{`<SectionHeader text="Información general" />`}</CodePreview></div>
                        <div className="space-y-4 rounded-2xl border border-slate-200 p-5 dark:border-slate-800"><h3 className="font-semibold">Iconos a ambos lados</h3><Section text="Calendario de citas" leftIcon={<CalendarDays size={14} />} rightIcon={<Search size={16} />} /><CodePreview label="leftIcon y rightIcon" preview={<Section text="Calendario de citas" leftIcon={<CalendarDays size={14} />} rightIcon={<Search size={16} />} />}>{`<SectionHeader\n  text="Calendario de citas"\n  leftIcon={<CalendarDays size={14} />}\n  rightIcon={<Search size={16} />}\n/>`}</CodePreview><p className="text-xs text-slate-500 dark:text-slate-400">Los iconos se alinean junto al título y al borde derecho del encabezado.</p></div>
                        <div className="space-y-4 rounded-2xl border border-slate-200 p-5 dark:border-slate-800"><h3 className="font-semibold">Acciones a la derecha</h3><Section text="PreDonador" rightIcon={<div className="flex items-center gap-2 text-base-700"><Search size={16} /><X size={16} /></div>} /><CodePreview label="Grupo de acciones" preview={<Section text="PreDonador" rightIcon={<div className="flex items-center gap-2 text-base-700"><Search size={16} /><X size={16} /></div>} />}>{`<SectionHeader\n  text="PreDonador"\n  rightIcon={\n    <div className="flex items-center gap-2">\n      <Search size={16} />\n      <X size={16} />\n    </div>\n  }\n/>`}</CodePreview><p className="text-xs text-slate-500 dark:text-slate-400">En el proyecto se usa este patrón para acciones de búsqueda y limpieza en encabezados de formulario.</p></div>
                        <div className="space-y-4 rounded-2xl border border-slate-200 p-5 dark:border-slate-800"><h3 className="font-semibold">Altura y espaciado personalizados</h3><Section text="Sección destacada" className="mb-3 h-8 px-3 text-sm" /><CodePreview label="className" preview={<Section text="Sección destacada" className="mb-3 h-8 px-3 text-sm" />}>{`<SectionHeader\n  text="Sección destacada"\n  className="mb-3 h-8 px-3 text-sm"\n/>`}</CodePreview><p className="text-xs text-slate-500 dark:text-slate-400">Las clases propias se agregan después de las clases base y pueden redefinirlas con utilidades compatibles.</p></div>
                        <div className="space-y-4 rounded-2xl border border-slate-200 p-5 dark:border-slate-800"><h3 className="font-semibold">Estilo en línea</h3><Section text="Encabezado con color propio" styles={{ backgroundColor: '#e0e7ff', color: '#3730a3', height: 32, paddingInline: 12 }} /><CodePreview label="styles" preview={<Section text="Encabezado con color propio" styles={{ backgroundColor: '#e0e7ff', color: '#3730a3', height: 32, paddingInline: 12 }} />}>{`<SectionHeader\n  text="Encabezado con color propio"\n  styles={{\n    backgroundColor: '#e0e7ff',\n    color: '#3730a3',\n    height: 32,\n    paddingInline: 12,\n  }}\n/>`}</CodePreview><p className="text-xs text-slate-500 dark:text-slate-400">styles aplica al contenedor; el texto interno conserva las clases que establece Text.</p></div>
                    </div>
                </DocSection>

                <DocSection id="layout" number="04" title="Estructura visual" description="El texto se renderiza con Text custom y las clases text-base-700, text-xs y font-bold. El estilo del texto no hereda automáticamente color desde el contenedor porque Text declara su propio color.">
                    <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800"><table className="w-full min-w-[720px] text-left text-sm"><thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500 dark:bg-slate-800 dark:text-slate-400"><tr><th className="px-4 py-3">Parte</th><th className="px-4 py-3">Estilo por defecto</th><th className="px-4 py-3">Personalización</th></tr></thead><tbody>{[
                        ['Contenedor', 'flex items-center justify-between, bg-base-100, h-5, px-1, rounded-sm', 'className y styles'],
                        ['Grupo izquierdo', 'flex items-center gap-2', 'Se compone de leftIcon y el texto'],
                        ['Texto', 'text-base-700, text-xs, font-bold', 'Lo renderiza internamente Text'],
                        ['Icono derecho', 'Contenido alineado al extremo derecho', 'rightIcon acepta ReactNode arbitrario'],
                    ].map(([part, style, customization]) => <tr key={part} className="border-t border-slate-100 align-top dark:border-slate-800"><td className="px-4 py-3 font-semibold">{part}</td><td className="px-4 py-3 font-mono text-xs text-slate-600 dark:text-slate-300">{style}</td><td className="px-4 py-3 text-slate-600 dark:text-slate-300">{customization}</td></tr>)}</tbody></table></div>
                </DocSection>

                <DocSection id="props" number="05" title="Referencia de props" description="El contrato actual está declarado en _SectionProps. El nombre del tipo puede cambiar al publicar SectionHeader.">
                    <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800"><table className="w-full min-w-[850px] text-left text-sm"><thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500 dark:bg-slate-800 dark:text-slate-400"><tr><th className="px-4 py-3">Prop</th><th className="px-4 py-3">Tipo</th><th className="px-4 py-3">Default</th><th className="px-4 py-3">Descripción</th></tr></thead><tbody>{props.map(([name, type, defaultValue, description]) => <tr key={name} className="border-t border-slate-100 align-top dark:border-slate-800"><td className="px-4 py-3 font-mono text-xs font-semibold text-cyan-800 dark:text-cyan-300">{name}</td><td className="px-4 py-3 font-mono text-xs text-slate-600 dark:text-slate-300">{type}</td><td className="px-4 py-3 font-mono text-xs text-slate-600 dark:text-slate-300">{defaultValue}</td><td className="px-4 py-3 leading-6 text-slate-600 dark:text-slate-300">{description}</td></tr>)}</tbody></table></div>
                </DocSection>

                <DocSection id="accessibility" number="06" title="Accesibilidad y notas">
                    <ul className="space-y-3 text-sm leading-6 text-slate-600 dark:text-slate-300"><li className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60"><strong className="text-slate-900 dark:text-slate-100">Jerarquía:</strong> el componente usa un div, no crea por sí mismo un encabezado semántico h1–h6. Colócalo bajo un encabezado HTML apropiado si se necesita esa semántica.</li><li className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60"><strong className="text-slate-900 dark:text-slate-100">Iconos interactivos:</strong> si rightIcon contiene acciones, cada control debe tener nombre accesible y manejo de teclado propio.</li><li className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60"><strong className="text-slate-900 dark:text-slate-100">Dark mode:</strong> los colores base dependen de los tokens de tema del proyecto consumidor.</li></ul>
                </DocSection>

                <footer className="border-t border-slate-200 py-7 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">Fuente: src/project/src/components/Section/index.tsx y src/project/src/models/components/section.ts. El componente todavía exporta Section; la biblioteca lo renombrará a SectionHeader.</footer>
            </article>

            <aside className="order-first lg:order-none lg:sticky lg:top-8 lg:h-fit"><p className="text-sm font-extrabold tracking-tight">TDI <span className="text-cyan-700 dark:text-cyan-400">/ Componentes</span></p><p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Componentes interno</p><nav className="mt-8 flex gap-2 overflow-x-auto lg:flex-col" aria-label="Secciones">{[['overview', 'Introducción'], ['import', 'Importación'], ['examples', 'Ejemplos'], ['layout', 'Estructura'], ['props', 'Props'], ['accessibility', 'Accesibilidad']].map(([id, label]) => <a key={id} href={`#${id}`} className="whitespace-nowrap rounded-lg px-3 py-2 text-sm text-slate-600 hover:bg-white hover:text-cyan-800 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-cyan-300">{label}</a>)}</nav></aside>
        </div>
    </main>
);

