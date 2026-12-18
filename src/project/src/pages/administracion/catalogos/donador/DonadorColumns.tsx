import lowerFirst from 'src/utils/lowerFirst';
import { Svg } from 'components/Svg';
import type { _Donador, _GetDonadorColumnsProps } from 'models/administracion/catalogos/donador';
import { formatDate, formatDateTime } from 'src/utils/formatDates';

export const GetDonadorColumns = ({
    orderColumns,
    onDelete,
    setCatalogSelect,
    showModal,
}: _GetDonadorColumnsProps) => {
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
                render: (row: _Donador) => (
                    <div className="flex space-x-2 px-1">
                        <Svg
                            className="fill-base-700 hover:fill-base-400 hover:cursor-pointer"
                            name="pencil"
                            onClick={() => {
                                setCatalogSelect(row);
                                showModal();
                            }}
                            size={20}
                        />
                        <Svg
                            className="fill-base-700 hover:fill-base-400 hover:cursor-pointer"
                            name="x"
                            onClick={() => {
                                setCatalogSelect(row);
                                onDelete();
                                showModal();
                            }}
                            size={20}
                        />
                    </div>
                ),
            };
        }
        if (col.nombre === 'FechaNacimiento') {
            return {
                ...col,
                accessor: col.field,
                header: col.nombre,
                render: (row: _Donador) =>
                    row.fechaNacimiento ? formatDate(row.fechaNacimiento) : '----',
            };
        }
        if (col.nombre === 'FechaCreo') {
            return {
                ...col,
                accessor: col.field,
                header: col.nombre,
                render: (row: _Donador) => (row.fechaCreo ? formatDateTime(row.fechaCreo) : '----'),
            };
        }
        if (col.nombre === 'FechaModifico') {
            return {
                ...col,
                accessor: col.field,
                header: col.nombre,
                render: (row: _Donador) =>
                    row.fechaModifico ? formatDateTime(row.fechaModifico) : '----',
            };
        }
        return {
            ...col,
            accessor: lowerFirst(col.nombre),
            header: col.field,
            width:
                col.nombre.toLowerCase() === 'descripcion'
                    ? '240px'
                    : col.nombre.toLowerCase().includes('usuario')
                      ? '120px'
                      : '',
        };
    });

    return mapperColumns;
};
