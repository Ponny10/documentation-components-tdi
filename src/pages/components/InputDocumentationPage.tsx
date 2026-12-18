import { useState } from 'react';
import { CodePreview } from '@components/CodePreview';
import { Input } from '../../project/src/components/Input';

const props = [
    ['type', 'React.HTMLInputTypeAttribute', "'text'", 'Tipo HTML del input. radio y checkbox activan el diseño compacto de toggle.'],
    ['name', 'string', '—', 'Nombre del campo; también participa como fallback para el id generado.'],
    ['value', 'string | number', '—', 'Valor controlado. El input renderiza value vacío si se pasa null o undefined junto con la prop.'],
    ['checked', 'boolean', '—', 'Estado de selección para checkbox y radio.'],
    ['onChange', '(event: ChangeEvent<HTMLInputElement>) => void', '—', 'Recibe el evento nativo de cambio. Con textTransform="uppercase", el valor del input se transforma antes de llamar el callback.'],
    ['label', 'React.ReactNode', '—', 'Etiqueta visible. Para inputs no toggle aparece arriba; para radio/checkbox aparece junto al control.'],
    ['required', 'boolean', 'false', 'Marca el campo como requerido y, si tiene label, muestra un asterisco visual.'],
    ['disabled', 'boolean', 'false', 'Deshabilita el input y aplica estilos de estado inactivo.'],
    ['error', 'string', '—', 'Mensaje de error. Activa aria-invalid y se representa como tooltip o texto según errorDisplay.'],
    ['errorDisplay', "'text' | 'tooltip'", "'tooltip'", 'Selecciona si el error se presenta en línea o como tooltip junto al extremo derecho del campo.'],
    ['reserveErrorSpace', 'boolean', 'false', 'En modo text, conserva una línea de altura para el mensaje incluso si error está vacío.'],
    ['success', 'boolean', 'false', 'Aplica borde y foco con el token success, salvo que error tenga prioridad.'],
    ['leftIcon / rightIcon', 'React.ReactNode', '—', 'Contenido opcional colocado dentro del campo a la izquierda o derecha. El input reserva padding según los iconos y el tooltip.'],
    ['maskType', '_MaskType', '—', 'Selecciona una máscara predefinida: phone, card, codigoPostal, money, agregadoMedico, nss, presion_arterial o nombrePersona.'],
    ['customMask', 'MaskOptions', '—', 'Configura una máscara personalizada con el formato de @react-input/mask. Si se pasan ambas opciones, maskType tiene prioridad.'],
    ['textTransform', "'uppercase' | 'lowercase' | 'capitalize' | 'none'", "'none'", 'Aplica una clase CSS de transformación; uppercase también convierte el valor durante onChange.'],
    ['onEnterNext', '() => void', '—', 'Al presionar Enter, ejecuta este callback en lugar de buscar el siguiente control habilitado del formulario.'],
    ['editableLabel', 'boolean', 'false', 'Para checkbox/radio, reemplaza el texto fijo del label por un input de texto editable.'],
    ['onLabelChange', '(value: string) => void', '—', 'Recibe cambios del label editable de un checkbox/radio.'],
    ['className', 'string', "''", 'Clases CSS. En inputs normales se aplican al input y también se interpolan en el contenedor; en toggles se aplican al input.'],
    ['styles', 'React.CSSProperties', '—', 'Estilos en línea asignados tanto al wrapper (incluida la prop width) como al input.'],
    ['ref', 'React.Ref<HTMLInputElement>', '—', 'Referencia al input, combinada internamente con la referencia de useMask cuando se usa una máscara.'],
    ['Atributos HTML', 'React.InputHTMLAttributes<HTMLInputElement>', '—', 'Incluye placeholder, autoComplete, min, max, step, pattern, inputMode, aria-*, data-* y otros atributos de input.'],
] as const;

function InputPreview({ errorDisplay = 'tooltip' }: { errorDisplay?: 'text' | 'tooltip' }) {
    const [value, setValue] = useState('');
    const hasError = value.length > 0 && value.length < 5;

    return (
        <div className="w-full max-w-md">
            <Input
                label="Nombre de usuario"
                name={`input-preview-${errorDisplay}`}
                value={value}
                onChange={(event) => setValue(event.target.value)}
                placeholder="Escribe al menos 5 caracteres"
                error={hasError ? 'Usa al menos 5 caracteres.' : undefined}
                errorDisplay={errorDisplay}
                autoComplete="off"
            />
            <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">Prueba escribiendo menos de 5 caracteres.</p>
        </div>
    );
}

function Section({ id, number, title, description, children }: { id: string; number: string; title: string; description?: string; children: React.ReactNode }) {
    return (
        <section id={id} className="scroll-mt-8 border-t border-slate-200 py-12 dark:border-slate-800">
            <p className="text-xs font-bold uppercase tracking-[.18em] text-cyan-700 dark:text-cyan-400">{number} · Input</p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 dark:text-white">{title}</h2>
            {description && <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600 dark:text-slate-300">{description}</p>}
            <div className="mt-7">{children}</div>
        </section>
    );
}

export const InputDocumentationPage = () => {
    const [checked, setChecked] = useState(false);

    return (
        <main className="min-h-screen bg-[#f5f8fa] text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
            <div className="mx-auto grid max-w-[1600px] gap-8 px-5 py-10 lg:grid-cols-[minmax(0,1fr)_220px] lg:px-8 xl:gap-10">
                <article className="min-w-0 rounded-3xl border border-slate-200 bg-white px-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 md:px-10">
                    <header id="top" className="py-12">
                        <div className="flex flex-wrap gap-2"><span className="rounded-full bg-cyan-50 px-3 py-1 text-xs font-semibold text-cyan-800 dark:bg-cyan-950 dark:text-cyan-200">@tdi/ui-components</span><span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">components/Input</span></div>
                        <h1 className="mt-5 text-4xl font-black tracking-tight">Input</h1>
                        <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-600 dark:text-slate-300">Campo de entrada que amplía el input HTML con etiquetas, iconos, validación, máscaras, transformación de texto y navegación por teclado.</p>
                        <div className="mt-7 rounded-2xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-950"><InputPreview /></div>
                    </header>

                    <Section id="overview" number="01" title="Introducción" description="Input crea un elemento nativo input y lo envuelve para mostrar una etiqueta, iconos opcionales y estados de validación.">
                        <div className="grid gap-4 sm:grid-cols-3">{[
                            ['Formularios', 'Hereda la mayoría de atributos HTML del input, además de value, checked y eventos nativos.'],
                            ['Validación', 'Muestra el error como tooltip junto al lado derecho o como mensaje debajo del campo.'],
                            ['Máscaras', 'Ofrece formatos predefinidos y máscaras personalizadas mediante @react-input/mask.'],
                        ].map(([title, description]) => <div key={title} className="rounded-2xl border border-slate-200 p-5 dark:border-slate-800"><h3 className="font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{description}</p></div>)}</div>
                    </Section>

                    <Section id="import" number="02" title="Importación" description="Input es una exportación nombrada del paquete de componentes.">
                        <CodePreview label="Input · importación y uso" preview={<InputPreview />}>
                            {`import { Input } from '@tdi/ui-components';\n\nexport function Example() {\n  const [value, setValue] = useState('');\n\n  return (\n    <Input\n      label="Nombre"\n      name="name"\n      value={value}\n      onChange={(event) => setValue(event.target.value)}\n      placeholder="Escribe tu nombre"\n    />\n  );\n}`}
                        </CodePreview>
                    </Section>

                    <Section id="examples" number="03" title="Ejemplos de uso" description="Cada demostración interactiva instancia el componente Input del proyecto fuente.">
                        <div className="grid gap-6 xl:grid-cols-2">
                            <div className="space-y-4 rounded-2xl border border-slate-200 p-5 dark:border-slate-800"><h3 className="font-semibold">Estado de error como tooltip</h3><InputPreview /><CodePreview label="Error en tooltip" preview={<InputPreview />}>{`<Input\n  label="Nombre de usuario"\n  name="username"\n  error={error}\n  errorDisplay="tooltip"\n/>`}</CodePreview></div>
                            <div className="space-y-4 rounded-2xl border border-slate-200 p-5 dark:border-slate-800"><h3 className="font-semibold">Error como texto</h3><InputPreview errorDisplay="text" /><CodePreview label="Error en línea" preview={<InputPreview errorDisplay="text" />}>{`<Input\n  label="Correo electrónico"\n  name="email"\n  error={error}\n  errorDisplay="text"\n  reserveErrorSpace\n/>`}</CodePreview></div>
                            <div className="space-y-4 rounded-2xl border border-slate-200 p-5 dark:border-slate-800"><h3 className="font-semibold">Máscara de teléfono</h3><div className="w-full max-w-md"><Input label="Teléfono" name="phone-example" maskType="phone" inputMode="numeric" placeholder="10 dígitos" /></div><CodePreview label="Máscara predefinida" preview={<Input label="Teléfono" name="phone-preview" maskType="phone" inputMode="numeric" placeholder="10 dígitos" />}>{`<Input\n  label="Teléfono"\n  name="phone"\n  maskType="phone"\n  inputMode="numeric"\n/>`}</CodePreview><p className="text-xs text-slate-500 dark:text-slate-400">Máscaras disponibles: phone, card, codigoPostal, money, agregadoMedico, nss, presion_arterial y nombrePersona.</p></div>
                            <div className="space-y-4 rounded-2xl border border-slate-200 p-5 dark:border-slate-800"><h3 className="font-semibold">Transformación a mayúsculas</h3><div className="w-full max-w-md"><Input label="Clave" name="code-example" textTransform="uppercase" placeholder="Escribe para transformar" /></div><CodePreview label="textTransform" preview={<Input label="Clave" name="code-preview" textTransform="uppercase" placeholder="Escribe para transformar" />}>{`<Input\n  label="Clave"\n  name="code"\n  textTransform="uppercase"\n/>`}</CodePreview></div>
                            <div className="space-y-4 rounded-2xl border border-slate-200 p-5 dark:border-slate-800"><h3 className="font-semibold">Checkbox y radio</h3><Input type="checkbox" name="notifications-example" label="Recibir notificaciones" checked={checked} onChange={(event) => setChecked(event.target.checked)} /><CodePreview label="Input toggle" preview={<Input type="checkbox" name="notifications-preview" label="Recibir notificaciones" checked={checked} onChange={(event) => setChecked(event.target.checked)} />}>{`<Input\n  type="checkbox"\n  name="notifications"\n  label="Recibir notificaciones"\n  checked={enabled}\n  onChange={(event) => setEnabled(event.target.checked)}\n/>`}</CodePreview><p className="text-xs text-slate-500 dark:text-slate-400">Los toggles usan un layout compacto y su etiqueta aparece junto al control.</p></div>
                            <div className="space-y-4 rounded-2xl border border-slate-200 p-5 dark:border-slate-800"><h3 className="font-semibold">Enter y avance de foco</h3><div className="grid max-w-md gap-3"><Input name="first-enter-example" label="Campo uno" placeholder="Escribe y presiona Enter" onEnterNext={() => document.getElementById('second-enter-example')?.focus()} /><Input id="second-enter-example" name="second-enter-example" label="Campo dos" placeholder="Recibe el foco" /></div><CodePreview label="onEnterNext">{`<Input\n  name="first"\n  onEnterNext={() => secondInputRef.current?.focus()}\n/>`}</CodePreview><p className="text-xs text-slate-500 dark:text-slate-400">Sin onEnterNext, Enter enfoca el siguiente control habilitado del formulario.</p></div>
                        </div>
                    </Section>

                    <Section id="states" number="04" title="Estados de validación y foco" description="El error tiene prioridad visual sobre success. El errorDisplay determina dónde aparece el mensaje.">
                        <div className="grid gap-4 sm:grid-cols-3">
                            <div className="rounded-2xl border border-slate-200 p-5 dark:border-slate-800"><h3 className="mb-3 font-semibold">Normal</h3><Input name="normal-state" placeholder="Campo normal" /></div>
                            <div className="rounded-2xl border border-emerald-200 p-5 dark:border-emerald-900"><h3 className="mb-3 font-semibold">Success</h3><Input name="success-state" success value="Validado" readOnly /></div>
                            <div className="rounded-2xl border border-red-200 p-5 dark:border-red-900"><h3 className="mb-3 font-semibold">Error</h3><Input name="error-state" error="El valor no es válido." errorDisplay="text" value="Inválido" readOnly /></div>
                        </div>
                    </Section>

                    <Section id="props" number="05" title="Referencia de props" description="Además de las props extendidas, estos campos personalizados están declarados en _InputProps.">
                        <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800"><table className="w-full min-w-[1000px] text-left text-sm"><thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500 dark:bg-slate-800 dark:text-slate-400"><tr><th className="px-4 py-3">Prop</th><th className="px-4 py-3">Tipo</th><th className="px-4 py-3">Default</th><th className="px-4 py-3">Descripción</th></tr></thead><tbody>{props.map(([name, type, defaultValue, description]) => <tr key={name} className="border-t border-slate-100 align-top dark:border-slate-800"><td className="px-4 py-3 font-mono text-xs font-semibold text-cyan-800 dark:text-cyan-300">{name}</td><td className="px-4 py-3 font-mono text-xs text-slate-600 dark:text-slate-300">{type}</td><td className="px-4 py-3 font-mono text-xs text-slate-600 dark:text-slate-300">{defaultValue}</td><td className="px-4 py-3 leading-6 text-slate-600 dark:text-slate-300">{description}</td></tr>)}</tbody></table></div>
                    </Section>

                    <Section id="dependencies" number="06" title="Dependencias y empaquetado">
                        <div className="space-y-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
                            <p className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60"><strong className="text-slate-900 dark:text-slate-100">@react-input/mask:</strong> dependencia runtime directa de Input para useMask y tipo MaskOptions.</p>
                            <p className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60"><strong className="text-slate-900 dark:text-slate-100">@floating-ui/react:</strong> Input usa useMergeRefs y el ErrorTooltip que lo acompaña usa Floating UI para posicionar el mensaje.</p>
                            <p className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60"><strong className="text-slate-900 dark:text-slate-100">Peer dependencies:</strong> para una librería publicada puede declararse React, React DOM y estas dependencias como peers; el bundler debe además externalizarlas. PeerDependencies por sí solas no impiden que Vite las incluya en el bundle.</p>
                            <p className="rounded-xl border border-cyan-200 bg-cyan-50 p-4 text-cyan-950 dark:border-cyan-900 dark:bg-cyan-950/40 dark:text-cyan-100"><strong>Estado de este repositorio:</strong> src/project usa Vite como aplicación web y no tiene configuración de build de librería. Para compartir estas dependencias sin empaquetarlas, hace falta configurar build.lib y rollupOptions.external en la distribución de @tdi/ui-components.</p>
                        </div>
                    </Section>

                    <Section id="accessibility" number="07" title="Accesibilidad y notas">
                        <ul className="space-y-3 text-sm leading-6 text-slate-600 dark:text-slate-300"><li className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60"><strong className="text-slate-900 dark:text-slate-100">Label:</strong> se asocia con el input por htmlFor y el id generado desde id, name o useId.</li><li className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60"><strong className="text-slate-900 dark:text-slate-100">Errores:</strong> aria-invalid se activa y aria-describedby se combina con la referencia anterior que proporcione el consumidor.</li><li className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60"><strong className="text-slate-900 dark:text-slate-100">Enter:</strong> el comportamiento predeterminado evita el envío del formulario y enfoca el siguiente control disponible; define onEnterNext para una acción personalizada.</li><li className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60"><strong className="text-slate-900 dark:text-slate-100">Transformación:</strong> uppercase cambia el valor en el evento de entrada, además de aplicar una clase de presentación.</li></ul>
                    </Section>

                    <footer className="border-t border-slate-200 py-7 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">Fuente: src/project/src/components/Input/index.tsx, mask.ts, textTransform.ts y src/project/src/models/components/input.ts.</footer>
                </article>

                <aside className="order-first lg:order-none lg:sticky lg:top-8 lg:h-fit"><p className="text-sm font-extrabold tracking-tight">TDI <span className="text-cyan-700 dark:text-cyan-400">/ Componentes</span></p><p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Componentes interno</p><nav className="mt-8 flex gap-2 overflow-x-auto lg:flex-col" aria-label="Secciones">{[['overview', 'Introducción'], ['import', 'Importación'], ['examples', 'Ejemplos'], ['states', 'Estados'], ['props', 'Props'], ['dependencies', 'Dependencias'], ['accessibility', 'Accesibilidad']].map(([id, label]) => <a key={id} href={`#${id}`} className="whitespace-nowrap rounded-lg px-3 py-2 text-sm text-slate-600 hover:bg-white hover:text-cyan-800 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-cyan-300">{label}</a>)}</nav></aside>
            </div>
        </main>
    );
};
