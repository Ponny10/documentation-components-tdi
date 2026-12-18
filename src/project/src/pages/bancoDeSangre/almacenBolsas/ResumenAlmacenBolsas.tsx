import { Text } from 'components/Text';
import type { _AlmacenBolsasSummary } from 'models/bancoDeSangre/almacenBolsas';
import { ResumenSkeleton } from './Skeletons';

type _AlmacenResumenItem = {
    id: string;
    label: string;
    description?: string;
    cantidad: number;
};

type _ResumenSectionProps = {
    title: string;
    items: _AlmacenResumenItem[];
};

type _ResumenAlmacenBolsasProps = {
    summary: _AlmacenBolsasSummary | null;
    loading: boolean;
    error: string | null;
};

const ResumenSection = ({ title, items }: _ResumenSectionProps) => {
    const maxCount = Math.max(0, ...items.map((item) => item.cantidad));

    return (
        <section className="flex min-h-0 min-w-0 flex-col rounded border border-base-200 p-2">
            <h3 className="mb-2 shrink-0 text-sm font-semibold text-base-700">{title}</h3>
            {items.length === 0 ? (
                <p className="text-sm text-base-700">Sin conteos para mostrar.</p>
            ) : (
                <div
                    aria-label={title}
                    className="flex flex-col gap-2 pr-2 overflow-y-auto"
                    role="list"
                    tabIndex={0}>
                    {items.map((item) => {
                        const percentage =
                            maxCount > 0 ? Math.round((item.cantidad / maxCount) * 100) : 0;

                        return (
                            <div key={item.id} role="listitem">
                                <div className="flex items-start justify-between gap-2">
                                    <div className="min-w-0">
                                        <Text
                                            text={item.label}
                                            custom
                                            className="text-base-700 text-sm"
                                        />
                                        {item.description ? (
                                            <Text
                                                text={item.description}
                                                custom
                                                className="text-base-500 text-xs"
                                            />
                                        ) : null}
                                    </div>
                                    <Text
                                        text={item.cantidad + ''}
                                        custom
                                        className="text-base-700 text-sm font-medium"
                                    />
                                </div>
                                <div aria-hidden="true" className="mt-1 h-1.5 rounded bg-base-200">
                                    <div
                                        className="h-full rounded bg-base-600"
                                        style={{ width: `${percentage}%` }}
                                    />
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </section>
    );
};

export default function ResumenAlmacenBolsas({
    summary,
    loading,
    error,
}: _ResumenAlmacenBolsasProps) {
    const bloodGroupItems: _AlmacenResumenItem[] = (summary?.conteoGrupoSanguineo ?? []).map(
        (item) => ({
            id: `${item.grupoSanguineoFk}-${item.grupoRhFk}`,
            label: `${item.grupoSanguineo} ${item.grupoRh}`,
            cantidad: item.cantidad,
        }),
    );
    const componentItems: _AlmacenResumenItem[] = (summary?.conteoComponentes ?? []).map(
        (item) => ({
            id: String(item.componenteFk),
            label: item.componenteClave,
            description: item.componente,
            cantidad: item.cantidad,
        }),
    );

    return (
        <section
            aria-labelledby="almacen-resumen-title"
            className="flex h-full min-h-0 min-w-0 flex-col gap-2 rounded-sm bg-white p-3 shadow"
            role="region">
            <header className="shrink-0">
                <h2 id="almacen-resumen-title" className="text-base font-semibold text-base-700">
                    Resumen del almacén
                </h2>
                <p className="text-sm text-base-700">Conteos según los filtros aplicados.</p>
            </header>

            {loading ? (
                <ResumenSkeleton />
            ) : error ? (
                <div
                    className="rounded border border-red-200 bg-red-50 p-2 text-sm text-red-700"
                    role="alert">
                    {error}
                </div>
            ) : !summary ? (
                <p className="text-sm text-base-700">No hay un resumen disponible.</p>
            ) : (
                <div className="grid min-h-0 flex-1 grid-cols-1 grid-rows-[minmax(0,1fr)_minmax(0,1fr)] gap-3 overflow-hidden">
                    <ResumenSection title="Por grupo sanguíneo y Rh" items={bloodGroupItems} />
                    <ResumenSection title="Por componente" items={componentItems} />
                </div>
            )}
        </section>
    );
}
