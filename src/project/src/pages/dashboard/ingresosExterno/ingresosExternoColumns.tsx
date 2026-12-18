import { formatDateTime } from 'utils/formatDates';
import type { _Column } from 'models/components/table';
import type { _IngresoExterno } from 'models/dashboard/ingresosExterno';
import { Svg } from 'components/Svg';

type _IngresosExternoColumnsProps = {
    onView: (row: _IngresoExterno) => void;
};

export const IngresosExternoColumns = ({
    onView,
}: _IngresosExternoColumnsProps): _Column<_IngresoExterno>[] => [
    {
        accessor: 'acciones',
        field: 'acciones',
        header: 'Acciones',
        nombre: 'Acciones',
        sortable: false,
        width: '100px',
        render: (row) => (
            <div className="flex items-center justify-center">
                <Svg
                    className="fill-base-700 hover:fill-base-400 hover:cursor-pointer"
                    name="eye"
                    onClick={() => onView(row)}
                    size={20}
                    tooltip="Visualizar"
                />
            </div>
        ),
    },
    {
        accessor: 'clave',
        field: 'clave',
        header: 'Ingreso',
        nombre: 'Ingreso',
        sortable: true,
        width: '140px',
        render: (row) => row.clave,
    },
    {
        accessor: 'fechaCreo',
        field: 'fechaCreo',
        header: 'Fecha',
        nombre: 'Fecha',
        sortable: true,
        width: '180px',
        render: (row) => formatDateTime(row.fechaCreo),
    },
    {
        accessor: 'envia',
        field: 'envia',
        header: 'Envia',
        nombre: 'Envia',
        sortable: true,
        width: '220px',
        render: (row) => row.envia,
    },
    {
        accessor: 'unidadMedica',
        field: 'unidadMedica',
        header: 'Unidad médica',
        nombre: 'Unidad médica',
        sortable: true,
        width: '220px',
        render: (row) => row.unidadMedica,
    },
    {
        accessor: 'unidadMedicaOrigen',
        field: 'unidadMedicaOrigen',
        header: 'Unidad origen',
        nombre: 'Unidad origen',
        sortable: true,
        width: '220px',
        render: (row) => row.unidadMedicaOrigen ?? '',
    },
    {
        accessor: 'totalBolsas',
        field: 'totalBolsas',
        header: 'Bolsas',
        nombre: 'Bolsas',
        sortable: true,
        width: '110px',
        render: (row) => String(row.totalBolsas),
    },
    {
        accessor: 'usuarioCreo',
        field: 'usuarioCreo',
        header: 'Usuario',
        nombre: 'Usuario',
        sortable: true,
        width: '180px',
        render: (row) => row.usuarioCreo,
    },
    {
        accessor: 'comentarios',
        field: 'comentarios',
        header: 'Comentarios',
        nombre: 'Comentarios',
        sortable: false,
        width: '260px',
        render: (row) => row.comentarios ?? '',
    },
];
