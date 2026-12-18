import { useState } from 'react';
import { CodePreview } from '@components/CodePreview';
import SignaturePad from '../../project/src/components/SignaturePad/SignaturePad';

const props = [
    ['width', 'number', '—', 'Declarada en SignaturePadProps, pero actualmente no se usa para dimensionar el canvas. El ancho se adapta al contenedor.'],
    ['height', 'number', '—', 'Declarada en SignaturePadProps, pero actualmente no se usa para dimensionar el canvas. La altura depende del espacio disponible y del mínimo visual del contenedor.'],
    ['disabled', 'boolean', 'false', 'Oculta los botones Limpiar y Guardar. El canvas todavía permite dibujar, así que no bloquea realmente la captura.'],
    ['initialValue', 'string | null', 'undefined', 'URL o data URL de una firma existente. Se muestra debajo del canvas y se combina con el nuevo trazo al guardar.'],
    ['onSave', '(blob: Blob, base64: string) => void', '—', 'Se llama con la firma exportada como Blob y como data URL JPEG, si canvas.toBlob devuelve un resultado.'],
] as const;

function SignatureDemo() {
    const [saved, setSaved] = useState<string | null>(null);
    const [notice, setNotice] = useState('Dibuja dentro del área para probar la captura.');

    return <div className="w-full max-w-xl space-y-3">
        <div className="h-64"><SignaturePad onSave={(blob, base64) => { setSaved(base64); setNotice(`Firma lista: ${Math.round(blob.size / 1024)} KB (JPEG).`); }} /></div>
        <p className="text-xs text-slate-500 dark:text-slate-400" role="status">{notice}</p>
        {saved && <img src={saved} alt="Firma guardada como ejemplo" className="max-h-32 rounded border border-slate-200 bg-white p-2 dark:border-slate-700" />}
    </div>;
}

function DocSection({ id, number, title, description, children }: { id: string; number: string; title: string; description?: string; children: React.ReactNode }) {
    return <section id={id} className="scroll-mt-8 border-t border-slate-200 py-12 dark:border-slate-800"><p className="text-xs font-bold uppercase tracking-[.18em] text-cyan-700 dark:text-cyan-400">{number} · SignaturePad</p><h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 dark:text-white">{title}</h2>{description && <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600 dark:text-slate-300">{description}</p>}<div className="mt-7">{children}</div></section>;
}

export const SignaturePadDocumentationPage = () => <main className="min-h-screen bg-[#f5f8fa] text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
    <div className="mx-auto grid max-w-[1600px] gap-8 px-5 py-10 lg:grid-cols-[minmax(0,1fr)_220px] lg:px-8 xl:gap-10">
        <article className="min-w-0 rounded-3xl border border-slate-200 bg-white px-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 md:px-10">
            <header id="top" className="py-12"><div className="flex flex-wrap gap-2"><span className="rounded-full bg-cyan-50 px-3 py-1 text-xs font-semibold text-cyan-800 dark:bg-cyan-950 dark:text-cyan-200">@tdi/ui-components</span><span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">components/SignaturePad</span></div><h1 className="mt-5 text-4xl font-black tracking-tight">SignaturePad</h1><p className="mt-4 max-w-3xl text-lg leading-8 text-slate-600 dark:text-slate-300">Área de captura de firma manuscrita que se adapta al tamaño de su contenedor y permite limpiar o guardar la imagen resultante.</p><div className="mt-7 rounded-2xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-950"><SignatureDemo /></div></header>

            <DocSection id="overview" number="01" title="Introducción" description="El componente usa signature_pad para capturar firmas manuscritas en un canvas. Observa el tamaño del elemento para ajustar la resolución según el devicePixelRatio y redibujar el trazo al cambiar el tamaño."><div className="grid gap-4 sm:grid-cols-2">{[['Captura de firma', 'Permite firmar dentro del área con mouse o pantalla táctil.'], ['Exportación', 'Compone la firma sobre fondo blanco y genera un JPEG como Blob y data URL.']].map(([title, text]) => <div key={title} className="rounded-2xl border border-slate-200 p-5 dark:border-slate-800"><h3 className="font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{text}</p></div>)}</div></DocSection>

            <DocSection id="import" number="02" title="Importación" description="En el código fuente actual SignaturePad es una exportación por defecto."><CodePreview label="SignaturePad · importación y uso" preview={<SignatureDemo />}>{`import SignaturePad from '@tdi/ui-components';\n\nexport function SignatureForm() {\n  const handleSave = (blob, base64) => {\n    // Guarda el archivo o el data URL\n  };\n\n  return <SignaturePad onSave={handleSave} />;\n}`}</CodePreview></DocSection>

            <DocSection id="examples" number="03" title="Ejemplos de uso" description="La demostración usa el componente del proyecto fuente y permite capturar, limpiar y guardar una firma."><div className="grid gap-6 xl:grid-cols-2"><div className="space-y-4 rounded-2xl border border-slate-200 p-5 dark:border-slate-800"><h3 className="font-semibold">Captura y guardado</h3><SignatureDemo /><CodePreview label="Guardar firma" preview={<SignatureDemo />}>{`<SignaturePad\n  onSave={(blob, base64) => {\n    uploadSignature(blob);\n    setPreview(base64);\n  }}\n/>`}</CodePreview></div><div className="space-y-4 rounded-2xl border border-slate-200 p-5 dark:border-slate-800"><h3 className="font-semibold">Firma inicial</h3><p className="text-sm leading-6 text-slate-600 dark:text-slate-300">Pasa una URL o data URL en initialValue. Aparece debajo del canvas y se incluye en la imagen exportada.</p><CodePreview label="Cargar firma" >{`<SignaturePad\n  initialValue={savedSignatureUrl}\n  onSave={(blob, base64) => persistSignature(blob)}\n/>`}</CodePreview><p className="text-xs text-slate-500 dark:text-slate-400">Limpiar borra el trazo del canvas; con initialValue, la imagen almacenada permanece visible debajo.</p></div></div></DocSection>

            <DocSection id="props" number="04" title="Referencia de props" description="Estas props corresponden a la interfaz SignaturePadProps del archivo fuente."><div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800"><table className="w-full min-w-[900px] text-left text-sm"><thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500 dark:bg-slate-800 dark:text-slate-400"><tr>{['Prop', 'Tipo', 'Default', 'Descripción'].map(x => <th key={x} className="px-4 py-3">{x}</th>)}</tr></thead><tbody>{props.map(([name, type, fallback, description]) => <tr key={name} className="border-t border-slate-100 align-top dark:border-slate-800"><td className="px-4 py-3 font-mono text-xs font-semibold text-cyan-800 dark:text-cyan-300">{name}</td><td className="px-4 py-3 font-mono text-xs text-slate-600 dark:text-slate-300">{type}</td><td className="px-4 py-3 font-mono text-xs text-slate-600 dark:text-slate-300">{fallback}</td><td className="px-4 py-3 leading-6 text-slate-600 dark:text-slate-300">{description}</td></tr>)}</tbody></table></div></DocSection>

            <DocSection id="behavior" number="05" title="Comportamiento y notas"><ul className="space-y-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{[
                ['Tamaño', 'El canvas ocupa el contenedor. Aunque width y height están en la interfaz, el código actual no las aplica; define la dimensión en el elemento que envuelve SignaturePad.'],
                ['disabled', 'Oculta los botones, pero el canvas sigue aceptando trazos. No debe tratarse como un bloqueo de edición.'],
                ['Guardar', 'Si la firma está vacía y no hay initialValue, muestra una alerta y no llama onSave. La salida es image/jpeg con fondo blanco.'],
                ['Firma inicial', 'Al combinar inicial y nuevos trazos, se carga una imagen existente en el canvas de salida. Si la URL es remota, el servidor debe permitir CORS para poder exportarla.'],
                ['Accesibilidad', 'El canvas no declara una etiqueta accesible ni controles de teclado. Proporciona instrucciones y una alternativa accesible al flujo de firma cuando el producto lo requiera.'],
            ].map(([title, text]) => <li key={title} className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60"><strong className="text-slate-900 dark:text-slate-100">{title}: </strong>{text}</li>)}</ul></DocSection>

            <footer className="border-t border-slate-200 py-7 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">Fuente: src/project/src/components/SignaturePad/SignaturePad.tsx y SignaturePad.css. Dependencia runtime: signature_pad.</footer>
        </article>
        <aside className="order-first lg:order-none lg:sticky lg:top-8 lg:h-fit"><p className="text-sm font-extrabold tracking-tight">TDI <span className="text-cyan-700 dark:text-cyan-400">/ Componentes</span></p><p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Componentes interno</p><nav className="mt-8 flex gap-2 overflow-x-auto lg:flex-col" aria-label="Secciones">{[['overview', 'Introducción'], ['import', 'Importación'], ['examples', 'Ejemplos'], ['props', 'Props'], ['behavior', 'Comportamiento']].map(([id, label]) => <a key={id} href={`#${id}`} className="whitespace-nowrap rounded-lg px-3 py-2 text-sm text-slate-600 hover:bg-white hover:text-cyan-800 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-cyan-300">{label}</a>)}</nav></aside>
    </div>
</main>;
