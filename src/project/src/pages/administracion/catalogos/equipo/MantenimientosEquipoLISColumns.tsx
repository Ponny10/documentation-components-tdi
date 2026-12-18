import { Svg } from 'components/Svg';
import type { _MantenimientoEquipoLIS } from 'models/administracion/catalogos/equipoLIS';
import type { _Column } from 'models/components/table';
import { formatDateOnly } from 'utils/formatDates';
import { getEstiloDiasRestantesMantenimiento } from 'utils/getEstiloDiasRestantesMantenimiento';

export const GetMantenimientosEquipoLISColumns = (
    ocupado: boolean,
    onSolicitarEliminar: (row: _MantenimientoEquipoLIS) => void,
): _Column<_MantenimientoEquipoLIS>[] => [
    {
        accessor: 'fechaMantenimiento',
        header: 'Fecha de mantenimiento',
        render: (row) => formatDateOnly(row.fechaMantenimiento),
    },
    {
        accessor: 'diasRestantesTexto',
        header: 'Días restantes',
        render: (row) => row.diasRestantesTexto || row.diasRestantes,
        sortValue: (row) => row.diasRestantes,
        cellStyle: (row) => getEstiloDiasRestantesMantenimiento(row.diasRestantes),
    },
    {
        header: 'Acciones',
        sortable: false,
        render: (row) => (
            <Svg
                name="trash"
                size={20}
                tooltip={`Eliminar mantenimiento del ${formatDateOnly(row.fechaMantenimiento)}`}
                className={ocupado ? 'text-base-400' : 'text-base-700 hover:text-base-400'}
                clickable={!ocupado}
                onClick={() => onSolicitarEliminar(row)}
            />
        ),
    },
];
