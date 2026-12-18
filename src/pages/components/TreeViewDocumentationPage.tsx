import { useState } from 'react';
import { ChevronDown, ChevronRight, FileText, Folder, FolderOpen } from 'lucide-react';
import { CodePreview } from '@components/CodePreview';
import { TreeView } from '../../project/src/components/TreeView';

type TreeNode = { id: string; label: string; children?: TreeNode[] };
const fileTree: TreeNode[] = [
    { id: 'src', label: 'src', children: [
        { id: 'components', label: 'components', children: [
            { id: 'button-tsx', label: 'Button.tsx' },
            { id: 'treeview-tsx', label: 'TreeView.tsx' },
        ] },
        { id: 'pages', label: 'pages', children: [
            { id: 'home-tsx', label: 'Home.tsx' },
            { id: 'settings-tsx', label: 'Settings.tsx' },
        ] },
        { id: 'app-tsx', label: 'App.tsx' },
    ] },
    { id: 'package-json', label: 'package.json' },
];

const props = [
    ['data', 'T[]', 'Requerido', 'Nodos de nivel superior para renderizar.'],
    ['getId', '(node: T) => string', 'Requerido', 'Devuelve un id único y estable para cada nodo. Se usa como key y para foco/expansión.'],
    ['getLabel', '(node: T) => string', '—', 'Devuelve el texto del nodo cuando no se proporciona renderContent. Si se omite, se usa el id.'],
    ['getChildren', '(node: T) => C[] | undefined', '—', 'Devuelve los hijos de un nodo. Cuando se omite, los nodos no tienen hijos salvo que se use renderChildren.'],
    ['renderContent', '(node, { isExpanded, hasChildren }) => ReactNode', '—', 'Renderiza el contenido del nodo y permite personalizar iconos, texto y estilos.'],
    ['renderChildren', '(node, children) => ReactNode', '—', 'Personaliza el contenido expandible. Su presencia hace que cada nodo se considere con hijos.'],
    ['onSelect', '(node: T) => void', '—', 'Se llama cuando se activa un nodo con clic, Enter o Espacio.'],
    ['onExpandedChange', '(expanded: Set<string>) => void', '—', 'Recibe una copia del conjunto de ids actualmente expandidos después de cada toggle.'],
    ['autoFocus', 'boolean', 'false', 'Al activarse, enfoca el primer nodo de nivel superior.'],
    ['externalFocusNav', '_ExternalFocusNav', '—', 'Permite registrar nodos y delegar el manejo de Tab a un controlador de navegación externo.'],
] as const;

function NodeContent({ node, isExpanded, hasChildren }: { node: TreeNode; isExpanded: boolean; hasChildren: boolean }) {
    return <span className="flex min-h-9 w-full items-center gap-2 rounded-lg px-2 text-sm text-slate-700 hover:bg-cyan-50 group-focus-visible:bg-cyan-50 group-focus-visible:ring-2 group-focus-visible:ring-cyan-600 dark:text-slate-200 dark:hover:bg-slate-800 dark:group-focus-visible:bg-slate-800 dark:group-focus-visible:ring-cyan-400">
        {hasChildren ? (isExpanded ? <ChevronDown size={16} className="shrink-0 text-slate-500" /> : <ChevronRight size={16} className="shrink-0 text-slate-500" />) : <span className="w-4 shrink-0" />}
        {hasChildren ? (isExpanded ? <FolderOpen size={17} className="shrink-0 text-amber-600 dark:text-amber-400" /> : <Folder size={17} className="shrink-0 text-amber-600 dark:text-amber-400" />) : <FileText size={16} className="shrink-0 text-cyan-700 dark:text-cyan-400" />}
        <span className="truncate">{node.label}</span>
    </span>;
}

function TreeDemo() {
    const [selected, setSelected] = useState('Ningún nodo seleccionado');
    const [expanded, setExpanded] = useState<Set<string>>(new Set(['src']));
    return <div className="w-full max-w-md space-y-3"><div className="rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-950"><TreeView<TreeNode> data={fileTree} getId={node => node.id} getLabel={node => node.label} getChildren={node => node.children} renderContent={(node, info) => <NodeContent node={node} {...info} />} onSelect={node => setSelected(`Seleccionado: ${node.label}`)} onExpandedChange={setExpanded} /></div><p className="text-xs text-slate-500 dark:text-slate-400" role="status">{selected} · {expanded.size} nodo(s) expandido(s).</p></div>;
}

function DocSection({ id, number, title, description, children }: { id: string; number: string; title: string; description?: string; children: React.ReactNode }) {
    return <section id={id} className="scroll-mt-8 border-t border-slate-200 py-12 dark:border-slate-800"><p className="text-xs font-bold uppercase tracking-[.18em] text-cyan-700 dark:text-cyan-400">{number} · TreeView</p><h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 dark:text-white">{title}</h2>{description && <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600 dark:text-slate-300">{description}</p>}<div className="mt-7">{children}</div></section>;
}

export const TreeViewDocumentationPage = () => <main className="min-h-screen bg-[#f5f8fa] text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
    <div className="mx-auto grid max-w-[1600px] gap-8 px-5 py-10 lg:grid-cols-[minmax(0,1fr)_220px] lg:px-8 xl:gap-10">
        <article className="min-w-0 rounded-3xl border border-slate-200 bg-white px-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 md:px-10">
            <header id="top" className="py-12"><div className="flex flex-wrap gap-2"><span className="rounded-full bg-cyan-50 px-3 py-1 text-xs font-semibold text-cyan-800 dark:bg-cyan-950 dark:text-cyan-200">@tdi/ui-components</span><span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">components/TreeView</span></div><h1 className="mt-5 text-4xl font-black tracking-tight">TreeView</h1><p className="mt-4 max-w-3xl text-lg leading-8 text-slate-600 dark:text-slate-300">Visualiza estructuras jerárquicas con expansión, selección y navegación por teclado. El componente aporta el comportamiento; renderContent permite definir la presentación de cada nodo.</p><div className="mt-7 rounded-2xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-950"><TreeDemo /></div></header>

            <DocSection id="overview" number="01" title="Introducción" description="TreeView<T, C> recorre los datos de forma recursiva y mantiene internamente los ids expandidos. Cada nodo es enfocable y puede activarse con clic, Enter o Espacio."><div className="grid gap-4 sm:grid-cols-3">{[['Jerarquía', 'getId identifica los nodos y getChildren define la estructura recursiva.'], ['Presentación', 'renderContent permite componer iconos, etiquetas y estilos propios.'], ['Teclado', 'Flechas arriba/abajo, Home/End y flechas izquierda/derecha controlan foco y expansión.']].map(([title, text]) => <div key={title} className="rounded-2xl border border-slate-200 p-5 dark:border-slate-800"><h3 className="font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{text}</p></div>)}</div></DocSection>

            <DocSection id="import" number="02" title="Importación" description="TreeView es una exportación nombrada y genérica para adaptar el tipo de los nodos de la aplicación."><CodePreview label="TreeView · importación y uso" preview={<TreeDemo />}>{`import { TreeView } from '@tdi/ui-components';\n\n<TreeView\n  data={nodes}\n  getId={(node) => node.id}\n  getLabel={(node) => node.label}\n  getChildren={(node) => node.children}\n  onSelect={(node) => setSelected(node)}\n/>`}</CodePreview></DocSection>

            <DocSection id="examples" number="03" title="Ejemplos de uso" description="Este ejemplo renderiza TreeView real y personaliza visualmente cada nodo mediante renderContent."><div className="grid gap-6 xl:grid-cols-2"><div className="space-y-4 rounded-2xl border border-slate-200 p-5 dark:border-slate-800"><h3 className="font-semibold">Árbol de archivos</h3><TreeDemo /><CodePreview label="Contenido de nodo" preview={<TreeDemo />}>{`renderContent={(node, { isExpanded, hasChildren }) => (\n  <span className="flex items-center gap-2">\n    {hasChildren && (isExpanded ? <FolderOpen /> : <Folder />)}\n    <span>{node.label}</span>\n  </span>\n)}`}</CodePreview></div><div className="space-y-4 rounded-2xl border border-slate-200 p-5 dark:border-slate-800"><h3 className="font-semibold">Seguimiento de expansión</h3><p className="text-sm leading-6 text-slate-600 dark:text-slate-300">onExpandedChange recibe un Set con los ids abiertos, útil para sincronizar el estado con el resto de la interfaz.</p><CodePreview label="Expansión controlada externamente">{`<TreeView\n  data={nodes}\n  getId={(node) => node.id}\n  getChildren={(node) => node.children}\n  onExpandedChange={(ids) => setExpandedIds(ids)}\n/>`}</CodePreview><p className="text-xs text-slate-500 dark:text-slate-400">La expansión sigue siendo interna; el callback notifica el resultado y no es una prop controlada.</p></div></div></DocSection>

            <DocSection id="props" number="04" title="Referencia de props" description="Las propiedades corresponden a _TreeViewProps<T, C>."><div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800"><table className="w-full min-w-[1000px] text-left text-sm"><thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500 dark:bg-slate-800 dark:text-slate-400"><tr>{['Prop', 'Tipo', 'Default', 'Descripción'].map(x => <th key={x} className="px-4 py-3">{x}</th>)}</tr></thead><tbody>{props.map(([name, type, fallback, description]) => <tr key={name} className="border-t border-slate-100 align-top dark:border-slate-800"><td className="px-4 py-3 font-mono text-xs font-semibold text-cyan-800 dark:text-cyan-300">{name}</td><td className="px-4 py-3 font-mono text-xs text-slate-600 dark:text-slate-300">{type}</td><td className="px-4 py-3 font-mono text-xs text-slate-600 dark:text-slate-300">{fallback}</td><td className="px-4 py-3 leading-6 text-slate-600 dark:text-slate-300">{description}</td></tr>)}</tbody></table></div></DocSection>

            <DocSection id="keyboard" number="05" title="Teclado, estilos y accesibilidad"><div className="space-y-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{[['Flechas arriba y abajo', 'Mueven el foco entre nodos visibles; Home y End saltan al primero y al último.'], ['Flechas derecha e izquierda', 'Expanden un nodo cerrado o colapsan uno abierto.'], ['Enter y Espacio', 'Expanden nodos con hijos y llaman onSelect.'], ['Estilos', 'El componente solo establece foco visible, cursor, sangría y transición de expansión. Usa renderContent para definir colores, iconos, separación y estados visuales coherentes con tu producto.'], ['Semántica', 'Los nodos se renderizan como elementos con role="button"; los grupos hijos se anidan en listas ul.']].map(([title, text]) => <p key={title} className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60"><strong className="text-slate-900 dark:text-slate-100">{title}: </strong>{text}</p>)}</div></DocSection>

            <footer className="border-t border-slate-200 py-7 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">Fuente: src/project/src/components/TreeView/index.tsx y src/project/src/models/components/treeView.ts.</footer>
        </article>
        <aside className="order-first lg:order-none lg:sticky lg:top-8 lg:h-fit"><p className="text-sm font-extrabold tracking-tight">TDI <span className="text-cyan-700 dark:text-cyan-400">/ Componentes</span></p><p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Componentes interno</p><nav className="mt-8 flex gap-2 overflow-x-auto lg:flex-col" aria-label="Secciones">{[['overview', 'Introducción'], ['import', 'Importación'], ['examples', 'Ejemplos'], ['props', 'Props'], ['keyboard', 'Teclado y estilos']].map(([id, label]) => <a key={id} href={`#${id}`} className="whitespace-nowrap rounded-lg px-3 py-2 text-sm text-slate-600 hover:bg-white hover:text-cyan-800 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-cyan-300">{label}</a>)}</nav></aside>
    </div>
</main>;
