import { useState } from 'react';
import { CodePreview } from '@components/CodePreview';

function ErrorTooltipPreview({ error, id, focused }: { error: string; id?: string; focused: boolean }) {
    const [hovered, setHovered] = useState(false);

    return (
        <span
            className="relative inline-flex items-center"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}>
            <span aria-hidden="true" className="cursor-help text-red-600 dark:text-red-400">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
                </svg>
            </span>
            {(hovered || focused) && (
                <span id={id} role="tooltip" className="absolute bottom-full right-0 z-50 mb-2 w-max max-w-56 break-words rounded-sm bg-red-600 px-2 py-1 text-xs leading-4 text-white shadow-md">
                    {error}
                </span>
            )}
        </span>
    );
}

const props = [
    ['error', 'string', 'Requerido', 'Mensaje de error que se muestra dentro del tooltip.'],
    ['focused', 'boolean', 'Requerido', 'Indica si el campo asociado tiene foco. El tooltip se abre cuando focused es true o cuando el puntero está sobre el icono de error.'],
    ['id', 'string', '—', 'Id opcional asignado al elemento role="tooltip". Puede usarse para relacionarlo con un control mediante aria-describedby.'],
] as const;

function Section({ id, number, title, description, children }: { id: string; number: string; title: string; description?: string; children: React.ReactNode }) {
    return (
        <section id={id} className="scroll-mt-8 border-t border-slate-200 py-12 dark:border-slate-800">
            <p className="text-xs font-bold uppercase tracking-[.18em] text-cyan-700 dark:text-cyan-400">{number} · ErrorTooltip</p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 dark:text-white">{title}</h2>
            {description && <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600 dark:text-slate-300">{description}</p>}
            <div className="mt-7">{children}</div>
        </section>
    );
}

export const ErrorTooltipDocumentationPage = () => {
    const [focused, setFocused] = useState(false);

    return (
        <main className="min-h-screen bg-[#f5f8fa] text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
            <div className="mx-auto grid max-w-[1600px] gap-8 px-5 py-10 lg:grid-cols-[minmax(0,1fr)_220px] lg:px-8 xl:gap-10">
                <article className="min-w-0 rounded-3xl border border-slate-200 bg-white px-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 md:px-10">
                    <header id="top" className="py-12">
                        <div className="flex flex-wrap gap-2">
                            <span className="rounded-full bg-cyan-50 px-3 py-1 text-xs font-semibold text-cyan-800 dark:bg-cyan-950 dark:text-cyan-200">@tdi/ui-components</span>
                            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">components/ErrorTooltip</span>
                        </div>
                        <h1 className="mt-5 text-4xl font-black tracking-tight">ErrorTooltip</h1>
                        <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-600 dark:text-slate-300">Tooltip de error con icono de advertencia, posicionamiento inteligente y apertura por hover o foco del campo asociado.</p>
                        <div className="mt-7 flex flex-wrap items-center gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-950">
                            <label htmlFor="header-field" className="text-sm">Campo con validación</label>
                            <div className="relative w-72 max-w-full">
                                <input id="header-field" aria-describedby="header-error" className="w-full rounded-md border border-red-400 bg-white px-3 py-2 pr-9 text-sm outline-none dark:bg-slate-900" value="" readOnly />
                                <span className="absolute inset-y-0 right-3 flex items-center"><ErrorTooltipPreview error="Este campo es obligatorio." id="header-error" focused={false} /></span>
                            </div>
                            <span className="text-xs text-slate-500 dark:text-slate-400">El indicador queda dentro del campo, a la derecha.</span>
                        </div>
                    </header>

                    <Section id="overview" number="01" title="Introducción" description="ErrorTooltip presenta un indicador de error compacto junto al control y muestra el mensaje en una capa flotante cuando el usuario pasa el cursor por el icono o el campo asociado está enfocado.">
                        <div className="grid gap-4 sm:grid-cols-3">
                            {[
                                ['Reutilizable', 'Puede acompañar inputs, selects, textareas u otros campos con mensajes de validación.'],
                                ['Posicionamiento adaptable', 'Se coloca arriba a la derecha y ajusta su posición si no hay espacio disponible.'],
                                ['Portal', 'El mensaje se monta en document.body para evitar recortes por overflow de los contenedores.'],
                            ].map(([title, description]) => <div key={title} className="rounded-2xl border border-slate-200 p-5 dark:border-slate-800"><h3 className="font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{description}</p></div>)}
                        </div>
                    </Section>

                    <div className="my-2 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm leading-6 text-amber-950 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-100" role="note">
                        <strong>Nota de uso:</strong> normalmente este componente complementa otros componentes y renderiza advertencias de error en los campos de formulario.
                    </div>

                    <Section id="import" number="02" title="Importación" description="En la librería se expondrá como componente independiente. La importación pública prevista es desde el paquete, aunque hoy la implementación viva dentro de Select.">
                        <CodePreview label="ErrorTooltip · importación y uso" preview={<div className="relative max-w-sm"><input aria-label="Correo electrónico" className="w-full rounded-md border border-red-400 bg-white px-3 py-2 pr-9 text-sm dark:bg-slate-900" value="correo-inválido" readOnly /><span className="absolute inset-y-0 right-3 flex items-center"><ErrorTooltipPreview error="Ingresa un correo electrónico válido." id="preview-email-error" focused={focused} /></span></div>}>
                            {`import { ErrorTooltip } from '@tdi/ui-components';\n\n<div className="relative">\n  <input\n    className="w-full pr-9"\n    aria-describedby="email-error"\n  />\n  <div className="absolute inset-y-0 right-3 flex items-center">\n    <ErrorTooltip\n      error="Ingresa un correo electrónico válido."\n      id="email-error"\n      focused={isEmailFocused}\n    />\n  </div>\n</div>`}
                        </CodePreview>
                        <p className="mt-3 text-xs leading-5 text-slate-500 dark:text-slate-400">La ruta del archivo fuente actual es Select/ErrorToolTip.tsx. El paquete lo publicará con export independiente.</p>
                    </Section>

                    <Section id="examples" number="03" title="Activación por foco y hover" description="focused normalmente se conecta al estado de foco del campo que muestra el error. El hover sobre el icono abre el tooltip sin depender de esa prop.">
                        <div className="grid gap-6 xl:grid-cols-2">
                            <div className="space-y-4 rounded-2xl border border-slate-200 p-5 dark:border-slate-800">
                                <h3 className="font-semibold">Foco controlado por el campo</h3>
                                <label className="flex items-center gap-3 text-sm"><input type="checkbox" checked={focused} onChange={(event) => setFocused(event.target.checked)} />Simular campo enfocado</label>
                                <div className="relative max-w-sm"><input aria-label="Nombre" aria-describedby="name-error" className="w-full rounded-md border border-red-400 bg-white px-3 py-2 pr-9 text-sm dark:bg-slate-900" value="" readOnly /><span className="absolute inset-y-0 right-3 flex items-center"><ErrorTooltipPreview error="El nombre es obligatorio." id="name-error" focused={focused} /></span></div>
                                <CodePreview label="Conexión al foco">{`<div className="relative">\n  <input className="w-full pr-9" aria-describedby="name-error" />\n  <div className="absolute inset-y-0 right-3 flex items-center">\n    <ErrorTooltip\n      error="El nombre es obligatorio."\n      id="name-error"\n      focused={isNameFocused}\n    />\n  </div>\n</div>`}</CodePreview>
                            </div>
                            <div className="space-y-4 rounded-2xl border border-slate-200 p-5 dark:border-slate-800">
                                <h3 className="font-semibold">Varios mensajes de error</h3>
                                <div className="flex max-w-sm flex-col gap-4"><div className="relative"><input aria-label="Correo" className="w-full rounded-md border border-red-400 bg-white px-3 py-2 pr-9 text-sm dark:bg-slate-900" value="correo" readOnly /><span className="absolute inset-y-0 right-3 flex items-center"><ErrorTooltipPreview error="Ingresa un correo electrónico válido." focused={false} /></span></div><div className="relative"><input aria-label="Contraseña" className="w-full rounded-md border border-red-400 bg-white px-3 py-2 pr-9 text-sm dark:bg-slate-900" value="123" readOnly /><span className="absolute inset-y-0 right-3 flex items-center"><ErrorTooltipPreview error="La contraseña debe tener al menos 8 caracteres." focused={false} /></span></div></div>
                                <CodePreview label="Un tooltip por campo">{`<ErrorTooltip error={emailError} focused={emailFocused} />\n<ErrorTooltip error={passwordError} focused={passwordFocused} />`}</CodePreview>
                            </div>
                        </div>
                    </Section>

                    <Section id="position" number="04" title="Posición y presentación" description="Floating UI calcula la ubicación con estrategia fixed, intenta placement top-end y aplica offset, flip, shift y límites de tamaño.">
                        <div className="grid gap-4 sm:grid-cols-2">
                            {[
                                ['Placement inicial', 'top-end: arriba y alineado al extremo final del icono.'],
                                ['Separación', 'offset(8): deja 8 px entre el icono y el mensaje.'],
                                ['Colisiones', 'flip y shift mantienen el tooltip visible dentro del viewport.'],
                                ['Dimensiones', 'Ancho máximo 224 px y altura limitada al espacio disponible. El texto puede envolver y desplazarse verticalmente.'],
                            ].map(([title, description]) => <div key={title} className="rounded-2xl border border-slate-200 p-5 dark:border-slate-800"><h3 className="font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{description}</p></div>)}
                        </div>
                    </Section>

                    <Section id="props" number="05" title="Referencia de props" description="El tipo de las props está definido inline en el archivo actual y no se exporta por separado.">
                        <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
                            <table className="w-full min-w-[760px] text-left text-sm">
                                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500 dark:bg-slate-800 dark:text-slate-400"><tr><th className="px-4 py-3">Prop</th><th className="px-4 py-3">Tipo</th><th className="px-4 py-3">Default</th><th className="px-4 py-3">Descripción</th></tr></thead>
                                <tbody>{props.map(([name, type, defaultValue, description]) => <tr key={name} className="border-t border-slate-100 align-top dark:border-slate-800"><td className="px-4 py-3 font-mono text-xs font-semibold text-cyan-800 dark:text-cyan-300">{name}</td><td className="px-4 py-3 font-mono text-xs text-slate-600 dark:text-slate-300">{type}</td><td className="px-4 py-3 font-mono text-xs text-slate-600 dark:text-slate-300">{defaultValue}</td><td className="px-4 py-3 leading-6 text-slate-600 dark:text-slate-300">{description}</td></tr>)}</tbody>
                            </table>
                        </div>
                    </Section>

                    <Section id="accessibility" number="06" title="Accesibilidad y notas de integración">
                        <ul className="space-y-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
                            <li className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60"><strong className="text-slate-900 dark:text-slate-100">Rol tooltip:</strong> el mensaje flotante incluye role="tooltip" y puede recibir un id para que el campo asociado lo referencie con aria-describedby.</li>
                            <li className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60"><strong className="text-slate-900 dark:text-slate-100">Icono decorativo:</strong> el icono de error tiene aria-hidden="true"; el texto del error debe estar asociado también al campo para tecnologías de asistencia.</li>
                            <li className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60"><strong className="text-slate-900 dark:text-slate-100">Uso complementario:</strong> conecta focused al foco real del control y muestra el componente cuando exista un mensaje de validación.</li>
                            <li className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60"><strong className="text-slate-900 dark:text-slate-100">Dependencia:</strong> la implementación utiliza @floating-ui/react y createPortal de React DOM.</li>
                        </ul>
                    </Section>

                    <footer className="border-t border-slate-200 py-7 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">Fuente: src/project/src/components/Select/ErrorToolTip.tsx y sus integraciones actuales en Input, Select y TextArea.</footer>
                </article>

                <aside className="order-first lg:order-none lg:sticky lg:top-8 lg:h-fit">
                    <p className="text-sm font-extrabold tracking-tight">TDI <span className="text-cyan-700 dark:text-cyan-400">/ Componentes</span></p>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Componentes interno</p>
                    <nav className="mt-8 flex gap-2 overflow-x-auto lg:flex-col" aria-label="Secciones">
                        {[
                            ['overview', 'Introducción'],
                            ['import', 'Importación'],
                            ['examples', 'Activación'],
                            ['position', 'Posicionamiento'],
                            ['props', 'Props'],
                            ['accessibility', 'Accesibilidad'],
                        ].map(([id, label]) => <a key={id} href={`#${id}`} className="whitespace-nowrap rounded-lg px-3 py-2 text-sm text-slate-600 hover:bg-white hover:text-cyan-800 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-cyan-300">{label}</a>)}
                    </nav>
                </aside>
            </div>
        </main>
    );
};
