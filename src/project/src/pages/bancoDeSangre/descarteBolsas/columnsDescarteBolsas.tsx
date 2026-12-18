import { formatDateTime } from 'src/utils/formatDates';
import type { _Column } from 'models/components/table';
import type { _DescarteBolsa } from 'models/bancoDeSangre/descartesBolsas';
import { Svg } from 'components/Svg';

type _DescarteBolsasColumnsProps = {
    onDetails: (descarteId: number) => void;
    onPrint: (descarteId: number) => void;
    onViewComprobante: (descarteId: number) => void;
};

export const getDescarteBolsasColumns = ({
    onDetails,
    onPrint,
    onViewComprobante,
}: _DescarteBolsasColumnsProps): _Column<_DescarteBolsa>[] => [
    {
        accessor: 'acciones',
        header: 'Acciones',
        sortable: false,
        width: '60px',
        render: (row) => (
            <div className="flex gap-2">
                <Svg tooltip="Detalles" name="eye" onClick={() => onDetails(row.descarteId)} />
                <Svg
                    tooltip="Imprimir comprobante"
                    name="printer"
                    onClick={() => onPrint(row.descarteId)}
                />
                <Svg
                    tooltip="Ver comprobante"
                    name="printer"
                    onClick={() => onViewComprobante(row.descarteId)}
                />
            </div>
        ),
    },
    {
        accessor: 'clave',
        header: 'Descarte',
        render: (row) => row.clave,
    },
    {
        accessor: 'fechaCreo',
        header: 'Fecha',
        render: (row) => formatDateTime(row.fechaCreo),
    },
    {
        accessor: 'responsable',
        header: 'Responsable',
        sortable: false,
        render: (row) => row.responsable,
    },
    {
        accessor: 'incinera',
        header: 'Incinera',
        sortable: false,
        render: (row) => row.incinera,
    },
    {
        accessor: 'totalBolsas',
        header: 'Bolsas',
        sortable: false,
        render: (row) => row.totalBolsas,
    },
];
