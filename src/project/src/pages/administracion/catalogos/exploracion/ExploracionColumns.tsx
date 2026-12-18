import type {
    _Exploracion,
    _GetExploracionColumnsProps,
} from 'models/administracion/catalogos/exploracion';
import { Svg } from 'components/Svg';
import lowerFirst from 'src/utils/lowerFirst';
import Checkbox from 'components/CheckBox';

export const GetExploracionColumns = ({
    onDelete,
    orderColumns,
    setCatalogSelect,
    showModal,
}: _GetExploracionColumnsProps) => {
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
                render: (row: _Exploracion) => (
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
                width: '80px',
            };
        }
        if (col.nombre.toLocaleLowerCase() === 'activa') {
            return {
                ...col,
                header: col.field,
                accessor: col.nombre,
                render: (row: _Exploracion) => (
                    <div className="flex space-x-2 px-1">
                        <Checkbox name={col.field} checked={row.activa} />
                    </div>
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
