import { formatDateTime } from 'utils/formatDates';
import Button from 'components/Button';
import { Svg } from 'components/Svg';
import type { _BolsaReconstitucion } from 'models/bancoDeSangre/sangreReconstituida';
import type { _Column } from 'models/components/table';

export const getBolsaColumns = (
    onDelete: (id: _BolsaReconstitucion['id']) => void,
): _Column<_BolsaReconstitucion>[] => [
    {
        header: 'Acciones',
        sortable: false,
        width: '80px',
        render: (row) => (
            <Button
                aria-label={`Eliminar unidad ${row.unidad}`}
                onClick={() => onDelete(row.id)}
                title="Eliminar"
                typeButton="custom">
                <Svg className="text-error" name="trash" size={19} />
            </Button>
        ),
    },
    { accessor: 'unidad', header: 'Unidad' },
    { accessor: 'componente', header: 'Componente' },
    { accessor: 'volumen', header: 'Volumen' },
    { accessor: 'grupoSanguineo', header: 'Grupo sanguíneo' },
    { accessor: 'grupoRh', header: 'Grupo RH' },
    {
        accessor: 'fechaExtraccion',
        header: 'Fecha de extracción',
        render: (row) => formatDateTime(row.fechaExtraccion),
    },
    {
        accessor: 'fechaCaducidad',
        header: 'Fecha de caducidad',
        render: (row) => formatDateTime(row.fechaCaducidad),
    },
];
