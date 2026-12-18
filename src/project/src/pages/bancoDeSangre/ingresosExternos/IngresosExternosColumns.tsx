import { formatDateTime } from 'src/utils/formatDates';
import lowerFirst from 'utils/lowerFirst';
import { Svg } from 'components/Svg';
import type { _Column } from 'models/components/table';
import type { _IngresoExterno } from 'models/bancoDeSangre/ingresosExternos';
import type { _OrderColumns } from 'models/administracion/catalogos/baseCatalog';

type _IngresosExternosColumnsProps = {
    onView: (row: _IngresoExterno) => void;
    orderColumns: _OrderColumns[];
};

const fallbackColumns: _OrderColumns[] = [
    { field: 'Clave', nombre: 'Clave', visible: true, orden: 0 },
    { field: 'Envía', nombre: 'Envia', visible: true, orden: 1 },
    {
        field: 'Unidad médica origen',
        nombre: 'UnidadMedicaOrigen',
        visible: true,
        orden: 2,
    },
    { field: 'Comentarios', nombre: 'Comentarios', visible: true, orden: 3 },
    { field: 'Total bolsas', nombre: 'TotalBolsas', visible: true, orden: 4 },
    { field: 'Activa', nombre: 'Activa', visible: true, orden: 5 },
    { field: 'Fecha creación', nombre: 'FechaCreo', visible: true, orden: 6 },
    { field: 'Acciones', nombre: 'Acciones', visible: true, orden: 7 },
];

export const getIngresosExternosColumns = ({
    onView,
    orderColumns,
}: _IngresosExternosColumnsProps): _Column<_IngresoExterno>[] =>
    [...(orderColumns.length > 0 ? orderColumns : fallbackColumns)]
        .sort((a, b) => a.orden - b.orden)
        .map((column) => {
            if (column.nombre.toLowerCase() === 'acciones') {
                return {
                    ...column,
                    accessor: column.nombre,
                    header: column.field,
                    width: '110px',
                    render: (row: _IngresoExterno) => (
                        <div className="flex items-center gap-3">
                            <Svg name="eye" tooltip="Visualizar" onClick={() => onView(row)} />
                        </div>
                    ),
                };
            }

            const accessor = lowerFirst(column.nombre);
            const normalizedAccessor = accessor.toLowerCase();
            return {
                ...column,
                accessor,
                header: column.field,
                render: normalizedAccessor.includes('fecha')
                    ? (row: _IngresoExterno) =>
                          formatDateTime(row[accessor as keyof _IngresoExterno] as string)
                    : normalizedAccessor === 'activa'
                      ? (row: _IngresoExterno) => (row.activa ? 'Sí' : 'No')
                      : normalizedAccessor === 'unidadmedicaorigen'
                        ? (row: _IngresoExterno) =>
                              row.unidadMedicaOrigen ?? row.detalles[0]?.unidadMedicaOrigen ?? ''
                        : undefined,
                width: normalizedAccessor.includes('fecha') ? '180px' : '',
            };
        });
