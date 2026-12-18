import { formatDateTime } from 'src/utils/formatDates';
import { Svg } from 'components/Svg';
import type { _Column } from 'models/components/table';
import type { _SolicitudTransfusionLocal } from 'models/dashboard/solicitud';

export const getColumnsTransfusionesLocales = (
    onDelete: (localId: string) => void,
): _Column<_SolicitudTransfusionLocal>[] => [
    {
        accessor: 'acciones',
        header: 'Acciones',
        sortable: false,
        width: '80px',
        render: (row) => (
            <Svg name="x" size={18} tooltip="Eliminar" onClick={() => onDelete(row.localId)} />
        ),
    },
    { accessor: 'bolsaClave', header: 'Clave de bolsa', sortable: false },
    { accessor: 'componente', header: 'Componente', sortable: false },
    { accessor: 'donador', header: 'Donador', sortable: false, width: '180px' },
    {
        accessor: 'fechaCaducidad',
        header: 'Fecha caducidad',
        sortable: false,
        render: (row) => formatDateTime(row.fechaCaducidad),
        width: '160px',
    },
    {
        accessor: 'temperatura',
        header: 'Temperatura C°',
        sortable: false,
        render: (row) => (row.temperatura === null ? '' : row.temperatura.toFixed(2)),
    },
];
