import Button from 'components/Button';
import type { _Column } from 'models/components/table';
import type { _EgresoExternoPuestoSangrado } from 'models/bancoDeSangre/egresosExternosPuestoSangrado';
import { formatDateTime } from 'utils/formatDates';

export const GetEgresosExternosPuestoSangradoColumns = ({
    onPrint,
    onView,
    onViewPrint,
}: {
    onPrint: (row: _EgresoExternoPuestoSangrado) => void;
    onView: (row: _EgresoExternoPuestoSangrado) => void;
    onViewPrint: (row: _EgresoExternoPuestoSangrado) => void;
}): _Column<_EgresoExternoPuestoSangrado>[] => [
    {
        accessor: 'clave',
        field: 'clave',
        header: 'Egreso',
        nombre: 'Egreso',
        sortable: true,
        render: (row) => row.clave,
    },
    {
        accessor: 'fechaCreo',
        field: 'fechaCreo',
        header: 'Fecha',
        nombre: 'Fecha',
        sortable: true,
        render: (row) => formatDateTime(row.fechaCreo),
    },
    {
        accessor: 'unidadMedicaOrigen',
        field: 'unidadMedicaOrigen',
        header: 'Unidad médica origen',
        nombre: 'Unidad médica origen',
        sortable: true,
        render: (row) => row.unidadMedicaOrigen,
    },
    {
        accessor: 'unidadMedicaDestino',
        field: 'unidadMedicaDestino',
        header: 'Destino',
        nombre: 'Destino',
        sortable: false,
        render: (row) => row.unidadMedicaDestino,
    },
    {
        accessor: 'totalUnidades',
        field: 'totalUnidades',
        header: 'Unidades',
        nombre: 'Unidades',
        sortable: false,
        render: (row) => String(row.detalles?.length ?? row.totalUnidades ?? 0),
    },
    {
        accessor: 'acciones',
        field: 'acciones',
        header: 'Acciones',
        nombre: 'Acciones',
        sortable: false,
        width: '520px',
        render: (row) => (
            <div className="flex flex-wrap gap-2">
                <Button
                    className="min-w-24"
                    onClick={() => onView(row)}
                    text="Visualizar"
                    typeButton="outline"
                />
                <Button
                    className="min-w-44"
                    onClick={() => onPrint(row)}
                    text="Imprimir Comprobante"
                    typeButton="outline"
                />
                <Button
                    className="min-w-44"
                    onClick={() => onViewPrint(row)}
                    text="Visualizar Comprobante"
                    typeButton="outline"
                />
            </div>
        ),
    },
];
