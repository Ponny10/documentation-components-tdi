import { Svg } from 'components/Svg';
import type {
    _DevolucionComponente,
    _GetDevolucionComponenteColumnsProps,
} from 'models/bancoDeSangre/devolucionComponentes';
import lowerFirst from 'src/utils/lowerFirst';

export const GetDevolucionComponenteColumns = ({
    onDelete: _onDelete,
    orderColumns,
    setCatalogSelect,
    showModal,
}: _GetDevolucionComponenteColumnsProps) => {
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
                render: (row: _DevolucionComponente) => (
                    <div className="flex space-x-2 px-1">
                        <Svg
                            className="fill-base-700 hover:fill-base-400 hover:cursor-pointer"
                            name="eye"
                            onClick={() => {
                                setCatalogSelect(row);
                                showModal();
                            }}
                            size={20}
                        />
                    </div>
                ),
                width: '80px',
            };
        }

        return {
            ...col,
            accessor: lowerFirst(col.nombre),
            header: col.field,
            width:
                col.nombre === 'Observaciones'
                    ? '240px'
                    : col.nombre === 'Unidad' || col.nombre === 'UsuarioRecibe'
                      ? '180px'
                      : col.nombre === 'UsuarioCreo' || col.nombre === 'UsuarioModifico'
                        ? '180px'
                        : col.nombre === 'FechaCreo' || col.nombre === 'FechaModifico'
                          ? '120px'
                          : '',
        };
    });

    return mapperColumns;
};
