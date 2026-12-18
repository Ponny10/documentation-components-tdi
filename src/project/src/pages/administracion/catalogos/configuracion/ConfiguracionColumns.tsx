import { Svg } from 'components/Svg';
import type {
    _Configuracion,
    _GetConfiguracionColumnsProps,
} from 'models/administracion/catalogos/configuracion';
import lowerFirst from 'src/utils/lowerFirst';

export const GetConfiguracionColumns = ({
    orderColumns,
    setCatalogSelect,
    showModal,
}: _GetConfiguracionColumnsProps) => {
    if (orderColumns === undefined) {
        return [];
    }

    const columnsSource = orderColumns;
    const visibleColumnsOrder = [...columnsSource].sort((a, b) => a.orden - b.orden);

    const mapperColumns = visibleColumnsOrder.map((col) => {
        if (col.nombre.toLowerCase() === 'acciones') {
            return {
                ...col,
                header: col.field,
                accessor: col.nombre,
                render: (row: _Configuracion) => (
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
                    </div>
                ),
                width: '60px',
            };
        }

        return {
            ...col,
            accessor: lowerFirst(col.nombre),
            header: col.field,
            width:
                col.nombre === 'Descripcion' || col.nombre === 'Valor'
                    ? '240px'
                    : col.nombre === 'Comentarios'
                      ? '280px'
                      : col.nombre === 'UsuarioCreo' || col.nombre === 'UsuarioModifico'
                        ? '180px'
                        : col.nombre === 'FechaCreo' || col.nombre === 'FechaModifico'
                          ? '140px'
                          : '',
        };
    });

    return mapperColumns;
};
