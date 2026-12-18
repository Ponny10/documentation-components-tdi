import { Input } from 'components/Input';
import type { _Column } from 'models/components/table';
import type { _IngresoExternoComponente } from 'models/bancoDeSangre/ingresosExternos';
import { Text } from 'components/Text';
import { formatDateTime } from 'src/utils/formatDates';

export const ingresoExternoComponentesColumns = (
    esAferesis: boolean,
): _Column<_IngresoExternoComponente>[] => [
    { accessor: 'clave', header: 'Clave', width: '120px' },
    { accessor: 'descripcion', header: 'Componente' },
    {
        accessor: 'volumenIdeal',
        header: 'Volumen',
        render: (row) => (
            <Input
                className="min-w-24"
                disabled={row.isCaducado || (esAferesis && row.clave !== 'PQF')}
                name={`volumen-${row.clave}`}
                step="0.01"
                type="number"
            />
        ),
    },
    {
        accessor: 'fechaCaducidad',
        header: 'Fecha de caducidad',
        render: (row) => (
            <Text
                className="text-base-700 text-xs"
                custom
                text={formatDateTime(row.fechaCaducidad)}
            />
        ),
        width: '120px',
    },
    {
        accessor: 'isCaducado',
        header: 'Estatus',
        render: (row) =>
            row.isCaducado ? (
                <Text
                    className="text-white text-xs bg-red-500 p-1 rounded"
                    custom
                    text="Caducada"
                />
            ) : esAferesis && row.clave !== 'PQF' ? (
                <Text
                    className="text-white text-xs bg-gray-300 p-1 rounded"
                    custom
                    text="No disponible"
                />
            ) : (
                <Text
                    className="text-white text-xs bg-success-500 p-1 rounded"
                    custom
                    text="Disponible"
                />
            ),
        width: '100px',
    },
];
