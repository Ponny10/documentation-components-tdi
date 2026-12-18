import { useState } from 'react';
import { CodePreview } from '@components/CodePreview';
import CheckBox from '../../project/src/components/CheckBox';

const props = [
    ['name', 'string', 'Requerido', 'Nombre del input checkbox. Se declara como obligatorio en CheckboxProps.'],
    ['checked', 'boolean', 'false', 'Controla si la casilla está marcada. El componente usa un checkbox controlado; actualiza este valor desde onChange.'],
    ['onChange', '(checked: boolean) => void', '—', 'Se ejecuta cuando cambia la casilla y recibe directamente el nuevo booleano checked, no el evento del input.'],
    ['label', 'string', '—', 'Texto visible asociado a la casilla. Sin label, el componente solo renderiza el input dentro de su label envolvente.'],
    ['labelClassName', 'string', "'text-base-700'", 'Clases CSS del Text que muestra label. El componente añade text-sm.'],
    ['className', 'string', "''", 'Clases CSS adicionales en el label envolvente.'],
    ['disabled', 'boolean', 'false', 'Deshabilita el input y aplica opacidad reducida; el label usa cursor-not-allowed.'],
    ['indeterminate', 'boolean', 'false', 'Establece la propiedad DOM indeterminate del input mediante un efecto. Puede coexistir con checked; es un estado visual, no un tercer valor de checked.'],
    ['styles', 'CSSProperties', '—', 'Estilos en línea aplicados directamente al input.'],
    ['ref', 'React.Ref<HTMLInputElement>', '—', 'Referencia al elemento input. El componente combina esta ref con la ref interna que administra indeterminate.'],
    ['Atributos de input', 'InputHTMLAttributes<HTMLInputElement>', '—', 'Acepta atributos estándar como id, required, title, aria-*, data-* y autoFocus, excepto onChange, value, type, ref y name, que tienen un contrato propio o los controla el componente.'],
] as const;

function Section({ id, number, title, description, children }: { id: string; number: string; title: string; description?: string; children: React.ReactNode }) {
    return (
        <section id={id} className="scroll-mt-8 border-t border-slate-200 py-12 dark:border-slate-800">
            <p className="text-xs font-bold uppercase tracking-[.18em] text-cyan-700 dark:text-cyan-400">{number} · CheckBox</p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 dark:text-white">{title}</h2>
            {description && <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600 dark:text-slate-300">{description}</p>}
            <div className="mt-7">{children}</div>
        </section>
    );
}

export const CheckboxDocumentationPage = () => {
    const [accepted, setAccepted] = useState(false);
    const [notifications, setNotifications] = useState(true);
    const [allSelected, setAllSelected] = useState(false);

    return (
        <main className="min-h-screen bg-[#f5f8fa] text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
            <div className="mx-auto grid max-w-[1600px] gap-8 px-5 py-10 lg:grid-cols-[minmax(0,1fr)_220px] lg:px-8 xl:gap-10">
                <article className="min-w-0 rounded-3xl border border-slate-200 bg-white px-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 md:px-10">
                    <header id="top" className="py-12">
                        <div className="flex flex-wrap gap-2">
                            <span className="rounded-full bg-cyan-50 px-3 py-1 text-xs font-semibold text-cyan-800 dark:bg-cyan-950 dark:text-cyan-200">@tdi/ui-components</span>
                            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">components/CheckBox</span>
                        </div>
                        <h1 className="mt-5 text-4xl font-black tracking-tight">CheckBox</h1>
                        <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-600 dark:text-slate-300">Casilla de selección controlada con etiqueta opcional, estado deshabilitado e indicador indeterminado. Su callback entrega el valor booleano actualizado.</p>
                        <div className="mt-7 flex flex-col gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-950">
                            <CheckBox name="overview-accepted" label="Acepto los términos" checked={accepted} onChange={setAccepted} />
                            <CheckBox name="overview-disabled" label="Opción no disponible" disabled />
                        </div>
                    </header>

                    <Section id="import" number="01" title="Importación" description="CheckBox se importa como exportación por defecto del paquete. Pasa name y controla su estado con checked y onChange.">
                        <CodePreview label="CheckBox · importación y uso" preview={<CheckBox name="preview-accepted" label="Acepto los términos" checked={accepted} onChange={setAccepted} />}>
                            {`import CheckBox from '@tdi/ui-components';\n\nexport function Example() {\n  const [accepted, setAccepted] = useState(false);\n\n  return (\n    <CheckBox\n      name="accepted"\n      label="Acepto los términos"\n      checked={accepted}\n      onChange={setAccepted}\n    />\n  );\n}`}
                        </CodePreview>
                    </Section>

                    <Section id="overview" number="02" title="Descripción" description="El componente renderiza un input type=checkbox dentro de un label. label, cuando existe, se muestra con el componente Text; clicking sobre el texto también activa la casilla.">
                        <div className="grid gap-4 sm:grid-cols-3">
                            {[
                                ['Controlado', 'checked define el valor; onChange entrega true o false para actualizar el estado del formulario.'],
                                ['Etiqueta asociada', 'label aparece junto al input dentro de un label nativo y hace clicable el texto.'],
                                ['Estados nativos', 'disabled y atributos estándar como required, id y aria-* se pasan al input.'],
                            ].map(([title, description]) => <div key={title} className="rounded-2xl border border-slate-200 p-5 dark:border-slate-800"><h3 className="font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{description}</p></div>)}
                        </div>
                    </Section>

                    <Section id="examples" number="03" title="Formas de uso" description="Los ejemplos interactivos usan el CheckBox original del proyecto.">
                        <div className="grid gap-6 xl:grid-cols-2">
                            <div className="space-y-4 rounded-2xl border border-slate-200 p-5 dark:border-slate-800">
                                <h3 className="font-semibold">Estado controlado</h3>
                                <CheckBox name="controlled-example" label="Activar notificaciones" checked={notifications} onChange={setNotifications} />
                                <p className="text-sm text-slate-600 dark:text-slate-300">Valor actual: <code>{String(notifications)}</code></p>
                                <CodePreview label="Estado controlado" preview={<CheckBox name="controlled-preview" label="Activar notificaciones" checked={notifications} onChange={setNotifications} />}>
                                    {`const [enabled, setEnabled] = useState(true);\n\n<CheckBox\n  name="notifications"\n  label="Activar notificaciones"\n  checked={enabled}\n  onChange={setEnabled}\n/>`}
                                </CodePreview>
                            </div>
                            <div className="space-y-4 rounded-2xl border border-slate-200 p-5 dark:border-slate-800">
                                <h3 className="font-semibold">Deshabilitado</h3>
                                <CheckBox name="disabled-example" label="No editable" checked disabled />
                                <CodePreview label="Casilla deshabilitada">{`<CheckBox\n  name="locked"\n  label="No editable"\n  checked\n  disabled\n/>`}</CodePreview>
                            </div>
                            <div className="space-y-4 rounded-2xl border border-slate-200 p-5 dark:border-slate-800">
                                <h3 className="font-semibold">Estado indeterminado</h3>
                                <CheckBox name="indeterminate-example" label="Seleccionar todos los elementos" checked={allSelected} indeterminate={!allSelected} onChange={setAllSelected} />
                                <p className="text-xs leading-5 text-slate-500 dark:text-slate-400">Haz clic para alternar entre indeterminado y seleccionado.</p>
                                <CodePreview label="Indeterminate" preview={<CheckBox name="indeterminate-preview" label="Seleccionar todos" checked={allSelected} indeterminate={!allSelected} onChange={setAllSelected} />}>
                                    {`<CheckBox\n  name="all"\n  label="Seleccionar todos"\n  checked={allSelected}\n  indeterminate={someSelected}\n  onChange={setAllSelected}\n/>`}
                                </CodePreview>
                            </div>
                            <div className="space-y-4 rounded-2xl border border-slate-200 p-5 dark:border-slate-800">
                                <h3 className="font-semibold">Atributos nativos y estilo de etiqueta</h3>
                                <CheckBox name="required-example" label="Campo obligatorio" required id="required-checkbox" labelClassName="font-medium text-indigo-700 dark:text-indigo-300" />
                                <CodePreview label="Atributos estándar">{`<CheckBox\n  id="required-checkbox"\n  name="accepted"\n  label="Campo obligatorio"\n  required\n  labelClassName="font-medium text-indigo-700"\n/>`}</CodePreview>
                            </div>
                            <div className="space-y-4 rounded-2xl border border-slate-200 p-5 dark:border-slate-800">
                                <h3 className="font-semibold">Sin etiqueta visible</h3>
                                <CheckBox name="iconic-checkbox" aria-label="Seleccionar fila" />
                                <CodePreview label="Solo control">{`<CheckBox\n  name="row-selected"\n  aria-label="Seleccionar fila"\n/>`}</CodePreview>
                                <p className="text-xs leading-5 text-slate-500 dark:text-slate-400">Si omites label, proporciona un nombre accesible, por ejemplo aria-label.</p>
                            </div>
                        </div>
                    </Section>

                    <Section id="behavior" number="04" title="Comportamiento y estilos" description="El input mantiene el aspecto nativo del navegador, con el color de acento definido por el tema de la aplicación.">
                        <div className="rounded-2xl border border-slate-200 p-5 dark:border-slate-800">
                            <h3 className="mb-4 font-semibold">Resumen</h3>
                            <ul className="space-y-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
                                <li className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60"><strong className="text-slate-900 dark:text-slate-100">Callback:</strong> onChange recibe el booleano checked; el componente no entrega el ChangeEvent.</li>
                                <li className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60"><strong className="text-slate-900 dark:text-slate-100">Indeterminado:</strong> se actualiza sobre la propiedad DOM input.indeterminate en un efecto de React.</li>
                                <li className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60"><strong className="text-slate-900 dark:text-slate-100">Clases:</strong> className se aplica al label contenedor; labelClassName se aplica al Text que muestra la etiqueta.</li>
                                <li className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60"><strong className="text-slate-900 dark:text-slate-100">Estilos en línea:</strong> styles se aplica al input, no al label ni al texto.</li>
                            </ul>
                        </div>
                    </Section>

                    <Section id="props" number="05" title="Referencia de props" description="CheckboxProps omite algunos atributos de input porque el componente los reemplaza por una API propia.">
                        <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
                            <table className="w-full min-w-[900px] text-left text-sm">
                                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500 dark:bg-slate-800 dark:text-slate-400"><tr><th className="px-4 py-3">Prop</th><th className="px-4 py-3">Tipo</th><th className="px-4 py-3">Default</th><th className="px-4 py-3">Descripción</th></tr></thead>
                                <tbody>{props.map(([name, type, defaultValue, description]) => <tr key={name} className="border-t border-slate-100 align-top dark:border-slate-800"><td className="px-4 py-3 font-mono text-xs font-semibold text-cyan-800 dark:text-cyan-300">{name}</td><td className="px-4 py-3 font-mono text-xs text-slate-600 dark:text-slate-300">{type}</td><td className="px-4 py-3 font-mono text-xs text-slate-600 dark:text-slate-300">{defaultValue}</td><td className="px-4 py-3 leading-6 text-slate-600 dark:text-slate-300">{description}</td></tr>)}</tbody>
                            </table>
                        </div>
                    </Section>

                    <Section id="accessibility" number="06" title="Accesibilidad y notas">
                        <ul className="space-y-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
                            <li className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60"><strong className="text-slate-900 dark:text-slate-100">Usa label cuando sea posible:</strong> el texto queda asociado mediante el label nativo que envuelve input y texto.</li>
                            <li className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60"><strong className="text-slate-900 dark:text-slate-100">Sin texto:</strong> agrega aria-label o conecta el input con un label externo mediante id/htmlFor para darle un nombre accesible.</li>
                            <li className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60"><strong className="text-slate-900 dark:text-slate-100">Semántica de grupo:</strong> usa fieldset y legend al reunir casillas relacionadas, por ejemplo un conjunto de preferencias.</li>
                        </ul>
                        <div className="mt-5 rounded-xl border border-cyan-200 bg-cyan-50 p-4 text-sm leading-6 text-cyan-950 dark:border-cyan-900 dark:bg-cyan-950/40 dark:text-cyan-100"><strong>Nota:</strong> la documentación pública solicitada usa el nombre Checkbox, mientras que el componente exportado en el proyecto se llama CheckBox y se importa como default desde el paquete.</div>
                    </Section>

                    <footer className="border-t border-slate-200 py-7 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">Fuente: src/project/src/components/CheckBox/index.tsx y usos del componente en formularios del proyecto.</footer>
                </article>

                <aside className="order-first lg:order-none lg:sticky lg:top-8 lg:h-fit">
                    <p className="text-sm font-extrabold tracking-tight">TDI <span className="text-cyan-700 dark:text-cyan-400">/ Componentes</span></p>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Componentes interno</p>
                    <nav className="mt-8 flex gap-2 overflow-x-auto lg:flex-col" aria-label="Secciones">
                        {[
                            ['import', 'Importación'],
                            ['overview', 'Descripción'],
                            ['examples', 'Ejemplos'],
                            ['behavior', 'Comportamiento'],
                            ['props', 'Props'],
                            ['accessibility', 'Accesibilidad'],
                        ].map(([id, label]) => <a key={id} href={`#${id}`} className="whitespace-nowrap rounded-lg px-3 py-2 text-sm text-slate-600 hover:bg-white hover:text-cyan-800 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-cyan-300">{label}</a>)}
                    </nav>
                </aside>
            </div>
        </main>
    );
};
