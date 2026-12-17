import { useState } from 'react';
import { CodePreview } from '@components/CodePreview';
import { RadioButton } from '@referenceComponent/RadioButton';

const props = [
    ['label', 'string', 'Requerido', 'Texto que se muestra junto al radio y queda dentro de la etiqueta HTML que envuelve al control.'],
    ['name', 'string', 'Requerido', 'Nombre del grupo. Los radios con el mismo name se comportan como opciones de un mismo grupo.'],
    ['value', 'string', "''", 'Valor de la opción. Se envía a onChange cuando se selecciona.'],
    ['checked', 'boolean', 'Requerido', 'Controla si esta opción está seleccionada. El grupo debe mantener una sola fuente de estado y actualizar checked según el valor elegido.'],
    ['onChange', '(value: string) => void', 'Requerido', 'Callback invocado al cambiar la opción. Recibe el value del RadioButton, no el ChangeEvent del input.'],
    ['disabled', 'boolean', 'false', 'Deshabilita el input nativo y muestra el componente con opacidad reducida y cursor no permitido.'],
    ['className', 'string', '—', 'Clases adicionales aplicadas al círculo visual del indicador. No se asignan al input ni al texto de la etiqueta.'],
] as const;

function Section({ id, number, title, description, children }: { id: string; number: string; title: string; description?: string; children: React.ReactNode }) {
    return (
        <section id={id} className="scroll-mt-8 border-t border-slate-200 py-12 dark:border-slate-800">
            <p className="text-xs font-bold uppercase tracking-[.18em] text-cyan-700 dark:text-cyan-400">{number} · RadioButton</p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 dark:text-white">{title}</h2>
            {description && <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600 dark:text-slate-300">{description}</p>}
            <div className="mt-7">{children}</div>
        </section>
    );
}

export const RadioButtonDocumentationPage = () => {
    const [plan, setPlan] = useState('standard');
    const [answer, setAnswer] = useState('yes');
    const [previewChoice, setPreviewChoice] = useState('yes');
    const [contactMethod, setContactMethod] = useState('email');
    const [initialAnswer, setInitialAnswer] = useState('yes');
    const [customStyle, setCustomStyle] = useState('normal');
    const [disabledChoice, setDisabledChoice] = useState('available');

    return (
        <main className="min-h-screen bg-[#f5f8fa] text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
            <div className="mx-auto grid max-w-[1600px] gap-8 px-5 py-10 lg:grid-cols-[minmax(0,1fr)_220px] lg:px-8 xl:gap-10">
                <article className="min-w-0 rounded-3xl border border-slate-200 bg-white px-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 md:px-10">
                    <header id="top" className="py-12">
                        <div className="flex flex-wrap gap-2"><span className="rounded-full bg-cyan-50 px-3 py-1 text-xs font-semibold text-cyan-800 dark:bg-cyan-950 dark:text-cyan-200">@tdi/ui-components</span><span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">components/RadioButton</span></div>
                        <h1 className="mt-5 text-4xl font-black tracking-tight">RadioButton</h1>
                        <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-600 dark:text-slate-300">Opción de selección única controlada. Agrupa varias opciones con el mismo name y actualiza el valor seleccionado desde onChange.</p>
                        <div className="mt-7 rounded-2xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-950">
                            <fieldset className="flex flex-wrap gap-6"><legend className="mb-3 text-sm font-semibold">Plan seleccionado</legend><RadioButton label="Básico" name="header-plan" value="basic" checked={plan === 'basic'} onChange={setPlan} /><RadioButton label="Estándar" name="header-plan" value="standard" checked={plan === 'standard'} onChange={setPlan} /><RadioButton label="Premium" name="header-plan" value="premium" checked={plan === 'premium'} onChange={setPlan} /></fieldset>
                            <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">Valor: <code>{plan}</code></p>
                        </div>
                    </header>

                    <Section id="overview" number="01" title="Introducción" description="RadioButton envuelve un input type=radio visualmente oculto y dibuja su propio indicador. El label clicable contiene tanto el input como el texto de la opción.">
                        <div className="grid gap-4 sm:grid-cols-3">{[
                            ['Selección única', 'name agrupa opciones y checked determina cuál está seleccionada.'],
                            ['Valor directo', 'onChange recibe el value de la opción activada, simplificando el estado controlado.'],
                            ['Indicador personalizado', 'className permite agregar clases al círculo exterior, incluso estilos condicionales.'],
                        ].map(([title, description]) => <div key={title} className="rounded-2xl border border-slate-200 p-5 dark:border-slate-800"><h3 className="font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{description}</p></div>)}</div>
                    </Section>

                    <Section id="import" number="02" title="Importación" description="RadioButton es una exportación nombrada de la librería. Define el mismo name y un value distinto para cada opción.">
                        <CodePreview label="RadioButton · importación y uso" preview={<div className="flex flex-wrap gap-5"><RadioButton label="Sí" name="preview-choice" value="yes" checked={previewChoice === 'yes'} onChange={setPreviewChoice} /><RadioButton label="No" name="preview-choice" value="no" checked={previewChoice === 'no'} onChange={setPreviewChoice} /></div>}>
                            {`import { RadioButton } from '@tdi/ui-components';\n\nconst [answer, setAnswer] = useState('yes');\n\n<RadioButton\n  label="Sí"\n  name="answer"\n  value="yes"\n  checked={answer === 'yes'}\n  onChange={setAnswer}\n/>\n<RadioButton\n  label="No"\n  name="answer"\n  value="no"\n  checked={answer === 'no'}\n  onChange={setAnswer}\n/>`}
                        </CodePreview>
                    </Section>

                    <Section id="examples" number="03" title="Formas de uso" description="Los ejemplos usan el RadioButton real y mantienen su estado controlado.">
                        <div className="grid gap-6 xl:grid-cols-2">
                            <div className="space-y-4 rounded-2xl border border-slate-200 p-5 dark:border-slate-800"><h3 className="font-semibold">Grupo de opciones</h3><fieldset className="flex flex-col gap-3"><legend className="mb-2 text-sm font-medium">Método de contacto</legend><RadioButton label="Correo electrónico" name="contact-method" value="email" checked={contactMethod === 'email'} onChange={setContactMethod} /><RadioButton label="Teléfono" name="contact-method" value="phone" checked={contactMethod === 'phone'} onChange={setContactMethod} /><RadioButton label="Mensaje SMS" name="contact-method" value="sms" checked={contactMethod === 'sms'} onChange={setContactMethod} /></fieldset><p className="text-xs text-slate-500 dark:text-slate-400">Selección actual: <code>{contactMethod}</code></p><CodePreview label="Grupo controlado">{`<RadioButton\n  label="Correo electrónico"\n  name="contact"\n  value="email"\n  checked={method === 'email'}\n  onChange={setMethod}\n/>`}</CodePreview></div>
                            <div className="space-y-4 rounded-2xl border border-slate-200 p-5 dark:border-slate-800"><h3 className="font-semibold">Opción deshabilitada</h3><div className="flex flex-col gap-3"><RadioButton label="Opción disponible" name="disabled-example" value="available" checked={disabledChoice === 'available'} onChange={setDisabledChoice} /><RadioButton label="Opción no disponible" name="disabled-example" value="unavailable" checked={disabledChoice === 'unavailable'} onChange={setDisabledChoice} disabled /></div><CodePreview label="disabled">{`<RadioButton\n  label="Opción no disponible"\n  name="choice"\n  value="unavailable"\n  checked={false}\n  onChange={setChoice}\n  disabled\n/>`}</CodePreview></div>
                            <div className="space-y-4 rounded-2xl border border-slate-200 p-5 dark:border-slate-800"><h3 className="font-semibold">Estilo personalizado del indicador</h3><div className="flex flex-col gap-3"><RadioButton label="Normal" name="custom-style" value="normal" checked={customStyle === 'normal'} onChange={setCustomStyle} className="border-indigo-500" /><RadioButton label="Con anillo" name="custom-style" value="ring" checked={customStyle === 'ring'} onChange={setCustomStyle} className="shadow-[0_0_0_2px_white,0_0_0_4px_#6366f1]" /></div><CodePreview label="className">{`<RadioButton\n  label="Opción"\n  name="choice"\n  value="custom"\n  checked={value === 'custom'}\n  onChange={setValue}\n  className="border-indigo-500"\n/>`}</CodePreview><p className="text-xs text-slate-500 dark:text-slate-400">className se aplica al círculo indicador; el texto conserva text-gray-700.</p></div>
                            <div className="space-y-4 rounded-2xl border border-slate-200 p-5 dark:border-slate-800"><h3 className="font-semibold">Selección inicial</h3><fieldset className="flex gap-5"><legend className="mb-3 text-sm font-medium">Respuesta</legend><RadioButton label="Sí" name="initial-answer" value="yes" checked={initialAnswer === 'yes'} onChange={setInitialAnswer} /><RadioButton label="No" name="initial-answer" value="no" checked={initialAnswer === 'no'} onChange={setInitialAnswer} /></fieldset><CodePreview label="Valor inicial">{`const [answer, setAnswer] = useState('yes');\n\n<RadioButton\n  label="Sí"\n  name="answer"\n  value="yes"\n  checked={answer === 'yes'}\n  onChange={setAnswer}\n/>`}</CodePreview></div>
                        </div>
                    </Section>

                    <Section id="behavior" number="04" title="Estado y presentación" description="El input nativo permanece enfocable y accesible para teclado; peer-focus-visible dibuja un anillo alrededor del indicador visual.">
                        <div className="grid gap-4 sm:grid-cols-2">
                            <div className="rounded-2xl border border-slate-200 p-5 dark:border-slate-800"><h3 className="font-semibold">No seleccionado</h3><div className="mt-3"><RadioButton label="Opción sin seleccionar" name="visual-unselected" value="no" checked={false} onChange={() => undefined} /></div><p className="mt-3 text-sm text-slate-600 dark:text-slate-300">Borde base-350 y centro transparente.</p></div>
                            <div className="rounded-2xl border border-slate-200 p-5 dark:border-slate-800"><h3 className="font-semibold">Seleccionado</h3><div className="mt-3"><RadioButton label="Opción seleccionada" name="visual-selected" value="yes" checked onChange={() => undefined} /></div><p className="mt-3 text-sm text-slate-600 dark:text-slate-300">Borde y centro base-700; punto interior con borde base-50.</p></div>
                        </div>
                    </Section>

                    <Section id="props" number="05" title="Referencia de props" description="El contrato se define en _RadioButtonProps del proyecto.">
                        <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800"><table className="w-full min-w-[850px] text-left text-sm"><thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500 dark:bg-slate-800 dark:text-slate-400"><tr><th className="px-4 py-3">Prop</th><th className="px-4 py-3">Tipo</th><th className="px-4 py-3">Default</th><th className="px-4 py-3">Descripción</th></tr></thead><tbody>{props.map(([name, type, defaultValue, description]) => <tr key={name} className="border-t border-slate-100 align-top dark:border-slate-800"><td className="px-4 py-3 font-mono text-xs font-semibold text-cyan-800 dark:text-cyan-300">{name}</td><td className="px-4 py-3 font-mono text-xs text-slate-600 dark:text-slate-300">{type}</td><td className="px-4 py-3 font-mono text-xs text-slate-600 dark:text-slate-300">{defaultValue}</td><td className="px-4 py-3 leading-6 text-slate-600 dark:text-slate-300">{description}</td></tr>)}</tbody></table></div>
                    </Section>

                    <Section id="accessibility" number="06" title="Accesibilidad y notas">
                        <ul className="space-y-3 text-sm leading-6 text-slate-600 dark:text-slate-300"><li className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60"><strong className="text-slate-900 dark:text-slate-100">Usa fieldset y legend:</strong> agrupa opciones relacionadas y agrega una leyenda que describa la pregunta del grupo.</li><li className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60"><strong className="text-slate-900 dark:text-slate-100">Nombre compartido:</strong> todas las opciones excluyentes deben tener el mismo name y values distintos.</li><li className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60"><strong className="text-slate-900 dark:text-slate-100">Controlado:</strong> actualiza checked desde el estado del grupo cuando onChange recibe el nuevo value.</li><li className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60"><strong className="text-slate-900 dark:text-slate-100">Foco de teclado:</strong> el input usa sr-only, no display:none, por lo que permanece en el orden de foco y el indicador muestra peer-focus-visible.</li></ul>
                    </Section>

                    <footer className="border-t border-slate-200 py-7 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">Fuente: src/project/src/components/RadioButton/index.tsx y src/project/src/models/components/radioButton.ts; ejemplo de integración consultado en preguntas de encuesta.</footer>
                </article>

                <aside className="order-first lg:order-none lg:sticky lg:top-8 lg:h-fit"><p className="text-sm font-extrabold tracking-tight">TDI <span className="text-cyan-700 dark:text-cyan-400">/ Componentes</span></p><p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Componentes interno</p><nav className="mt-8 flex gap-2 overflow-x-auto lg:flex-col" aria-label="Secciones">{[['overview', 'Introducción'], ['import', 'Importación'], ['examples', 'Ejemplos'], ['behavior', 'Estado y estilos'], ['props', 'Props'], ['accessibility', 'Accesibilidad']].map(([id, label]) => <a key={id} href={`#${id}`} className="whitespace-nowrap rounded-lg px-3 py-2 text-sm text-slate-600 hover:bg-white hover:text-cyan-800 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-cyan-300">{label}</a>)}</nav></aside>
            </div>
        </main>
    );
};
