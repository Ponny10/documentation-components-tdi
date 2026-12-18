import lowerFirst from 'src/utils/lowerFirst';
import { Svg } from 'components/Svg';
import type { _Estudio, _GetEstudioColumnsProps } from 'models/administracion/catalogos/estudio';
import Checkbox from 'components/CheckBox';

export const GetEstudioColumns = ({
    onDelete,
    orderColumns,
    setCatalogSelect,
    showModal,
}: _GetEstudioColumnsProps) => {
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
                render: (row: _Estudio) => (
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
                render: (row: _Estudio) => (
                    <div className="flex space-x-2 px-1">
                        <Checkbox name="activa" className="disabled" checked={row.activa === 'Si'} />
                    </div>
                ),
                width: '50px',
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
                        : 'auto',
        };
    });

    return mapperColumns;
};
