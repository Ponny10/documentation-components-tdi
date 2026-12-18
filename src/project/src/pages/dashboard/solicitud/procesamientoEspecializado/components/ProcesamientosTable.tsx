import Button from 'components/Button';
import { formatDateTime } from 'utils/formatDates';
import type { _DetalleProcesamientoRow } from '../helpers';
import type { _SolicitudProcesamientoDetalleDeleteRequest } from 'models/dashboard/solicitudProcesamientoEspecializado';
import { SectionTitle } from './SectionTitle';

type _Props = {
    canCapture: boolean;
    loading: boolean;
    rows: _DetalleProcesamientoRow[];
    saving: boolean;
    setDeleteTarget: (target: _SolicitudProcesamientoDetalleDeleteRequest) => void;
};

export const ProcesamientosTable = ({
    canCapture,
    loading,
    rows,
    saving,
    setDeleteTarget,
}: _Props) => (
    <div className="grid gap-2">
        <div className="flex items-center justify-between gap-2">
            <SectionTitle text="Procesamientos registrados" />
            <span className="rounded-sm border border-base-200 px-2 py-1 text-xs text-base-700">
                {rows.length} registro(s)
            </span>
        </div>
        <div className="overflow-auto rounded-sm border border-base-200">
            <table className="w-full min-w-[860px] text-left text-xs">
                <thead className="bg-base-50">
                    <tr>
                        <th className="p-2">Clave</th>
                        <th className="p-2">Procesamiento</th>
                        <th className="p-2">Fecha/hora solicitud</th>
                        <th className="p-2">Estatus</th>
                        <th className="p-2">Observaciones</th>
                        <th className="p-2">Detalle</th>
                        <th className="p-2">Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {loading ? (
                        <tr>
                            <td className="p-4 text-center text-base-700" colSpan={7}>
                                Cargando...
                            </td>
                        </tr>
                    ) : rows.length ? (
                        rows.map((row) => (
                            <tr className="border-t border-base-200" key={row.key}>
                                <td className="p-2">{row.clave}</td>
                                <td className="p-2 font-semibold text-base-700">
                                    {row.procesamiento}
                                </td>
                                <td className="p-2">{formatDateTime(row.fechaHoraSolicitud)}</td>
                                <td className="p-2">{row.estatus}</td>
                                <td className="p-2">{row.observaciones}</td>
                                <td className="p-2">{row.detalle}</td>
                                <td className="p-2">
                                    <Button
                                        disabled={saving || !canCapture}
                                        svgName="trash"
                                        text="Eliminar"
                                        type="button"
                                        typeButton="base"
                                        onClick={(event) => {
                                            event?.preventDefault();
                                            event?.stopPropagation();
                                            setDeleteTarget(row.deleteRequest);
                                        }}
                                    />
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td className="p-4 text-center text-base-700" colSpan={7}>
                                No hay procesamientos registrados.
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    </div>
);
