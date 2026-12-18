const estatus = [
    { descripcion: 'Abierta', color: '#88C0D0' },
    { descripcion: 'En proceso', color: '#EBCB8B' },
    { descripcion: 'Cerrada', color: '#A3BE8D' },
    { descripcion: 'Cancelada', color: '#8F616A' },
];

export function SimbologiaFallaEquipoLIS() {
    return (
        <div
            role="group"
            aria-label="Simbología de estatus de las fallas"
            className="mt-2 flex w-fit max-w-full flex-wrap items-center gap-x-3 gap-y-1 rounded border border-base-200 bg-base-50 px-3 py-2 text-xs text-base-700">
            <span className="font-semibold">Simbología</span>
            <ul className="flex flex-wrap items-center gap-x-3 gap-y-1">
                {estatus.map(({ descripcion, color }) => (
                    <li key={color} className="inline-flex items-center gap-2">
                        <span
                            aria-hidden="true"
                            className="size-3 shrink-0 rounded-full border border-black/15"
                            style={{ backgroundColor: color }}
                        />
                        {descripcion}
                    </li>
                ))}
            </ul>
        </div>
    );
}
