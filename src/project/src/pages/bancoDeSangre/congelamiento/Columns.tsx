import Button from 'components/Button';
import { Svg } from 'components/Svg';
import type { _Congelamiento } from 'models/bancoDeSangre/congelamiento';
import type { _Column } from 'models/components/table';

export const GetCongelamientoColumns = ({
    onDelete,
    onDetails,
}: {
    onDelete: (row: _Congelamiento) => void;
    onDetails: (row: _Congelamiento) => void;
}): _Column<_Congelamiento>[] => [
    {
        accessor: 'acciones',
        header: 'Acciones',
        sortable: false,
        width: '100px',
        render: (row) => (
            <div className="flex gap-3">
                <Button
                    aria-label={`Ver detalles ${row.folio}`}
                    onClick={() => onDetails(row)}
                    title="Detalles"
                    typeButton="custom">
                    <Svg name="eye" size={19} />
                </Button>
                <Button
                    aria-label={`Eliminar ${row.folio}`}
                    onClick={() => onDelete(row)}
                    title="Eliminar"
                    typeButton="custom">
                    <Svg className="text-error" name="trash" size={19} />
                </Button>
            </div>
        ),
    },
    { accessor: 'folio', header: 'Folio', render: (row) => row.folio },
    { accessor: 'componente', header: 'Componente', render: (row) => row.componente },
    { accessor: 'tanque', header: 'Tanque', render: (row) => row.tanque },
    { accessor: 'cajon', header: 'Cajón', render: (row) => row.cajon },
    { accessor: 'rack', header: 'Rack', render: (row) => row.rack },
    { accessor: 'posicion', header: 'Posición', render: (row) => row.posicion },
    { accessor: 'orden', header: 'Orden', render: (row) => row.orden },
];
