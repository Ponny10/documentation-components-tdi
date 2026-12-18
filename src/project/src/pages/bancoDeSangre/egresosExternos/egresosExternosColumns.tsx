import { Svg } from 'components/Svg';
import lowerFirst from 'src/utils/lowerFirst';
import type {
    _EgresoExternoColumnsProps,
    _EgresoExternoResponse,
} from 'models/bancoDeSangre/egresosExternos';
import { formatDateTime } from 'src/utils/formatDates';
import Checkbox from 'components/CheckBox';

export const EgresosExternosColumns = ({
    orderColumns,
    onDelete,
    onView,
}: _EgresoExternoColumnsProps) => {
    if (orderColumns === undefined) {
        return [];
    }

    const visibleColumnsOrder = [...orderColumns].sort((a, b) => a.orden - b.orden);

    const mapperColumns = visibleColumnsOrder.map((col) => {
        if (col.nombre.toLowerCase() === 'acciones') {
            return {
                ...col,
                header: col.field,
                accessor: col.nombre,
                render: (row: _EgresoExternoResponse) => (
                    <div className="flex space-x-2 px-1">
                        <Svg
                            className="fill-base-700 hover:fill-base-400 hover:cursor-pointer"
                            name="eye"
                            onClick={() => onView(row)}
                            size={20}
                        />
                        <Svg
                            className="fill-base-700 hover:fill-base-400 hover:cursor-pointer"
                            name="trash"
                            onClick={() => onDelete(row)}
                            size={20}
                        />
                    </div>
                ),
                width: '80px',
            };
        }
        if (col.nombre === 'FechaCreo') {
            return {
                ...col,
                header: col.field,
                accessor: col.nombre,
                render: (row: _EgresoExternoResponse) => formatDateTime(row.fechaCreo),
            };
        }
        if (col.nombre === 'Publico') {
            return {
                ...col,
                header: col.field,
                accessor: col.nombre,
                render: (row: _EgresoExternoResponse) => (
                    <Checkbox checked={row.publico} name={`publico-${row.clave}`} disabled />
                ),
            };
        }

        return {
            ...col,
            accessor: lowerFirst(col.nombre),
            header: col.field,
            width:
                col.nombre === 'Descripcion'
                    ? '240px'
                    : col.nombre === 'UsuarioCreo' || col.nombre === 'UsuarioModifico'
                      ? '180px'
                      : col.nombre === 'FechaCreo' || col.nombre === 'FechaModifico'
                        ? '120px'
                        : '',
        };
    });
    return mapperColumns;
};
