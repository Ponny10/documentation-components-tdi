import { formatDateTime } from 'utils/formatDates';
import Button from 'components/Button';
import Checkbox from 'components/CheckBox';
import { Svg } from 'components/Svg';
import type { _IrradiacionUnidad } from 'models/bancoDeSangre/irradiacion';
import type { _Column } from 'models/components/table';

export const GetIrradiacionColumns = ({
    onDelete,
    onToggleSeleccion,
    onToggleVigente,
}: {
    onDelete: (unidadId: string) => void;
    onToggleSeleccion: (unidadId: string) => void;
    onToggleVigente: (unidadId: string) => void;
}): _Column<_IrradiacionUnidad>[] => [
    {
        accessor: 'acciones',
        header: 'Acciones',
        sortable: false,
        width: '220px',
        render: (row) => (
            <div className="flex items-center gap-3">
                <Checkbox
                    checked={row.seleccionada}
                    label="Seleccionar"
                    name={`seleccionar-${row.unidadId}`}
                    onChange={() => onToggleSeleccion(row.unidadId)}
                />
                <Checkbox
                    checked={row.vigente}
                    label="Vigente"
                    name={`vigente-${row.unidadId}`}
                    onChange={() => onToggleVigente(row.unidadId)}
                />
                <Button
                    aria-label={`Eliminar unidad ${row.unidadId}`}
                    onClick={() => onDelete(row.unidadId)}
                    svgPosition="only"
                    title="Eliminar"
                    typeButton="custom">
                    <Svg name="trash" size={18} className="text-error" />
                </Button>
            </div>
        ),
    },
    {
        accessor: 'unidadId',
        header: 'UnidadId',
        render: (row) => row.unidadId,
    },
    {
        accessor: 'componente',
        header: 'Componente',
        render: (row) => row.componente,
    },
    {
        accessor: 'descripcionComponente',
        header: 'Descripción del componente',
        render: (row) => row.descripcionComponente,
    },
    {
        accessor: 'estatus',
        header: 'Estatus',
        render: (row) => row.estatus,
    },
    {
        accessor: 'proceso',
        header: 'Proceso',
        render: (row) => row.proceso,
    },
    {
        accessor: 'fechaFragmentacion',
        header: 'Fecha de fragmentación',
        render: (row) => formatDateTime(row.fechaFragmentacion),
    },
    {
        accessor: 'fechaCaducidad',
        header: 'Fecha de caducidad',
        render: (row) => formatDateTime(row.fechaCaducidad),
    },
    {
        accessor: 'volumen',
        header: 'Volumen',
        render: (row) => row.volumen,
    },
];
