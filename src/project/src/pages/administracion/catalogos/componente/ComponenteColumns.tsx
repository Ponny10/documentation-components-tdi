import { Svg } from 'components/Svg';
import type {
    _Componente,
    _GetComponenteColumnsProps,
} from 'models/administracion/catalogos/componente';
import lowerFirst from 'src/utils/lowerFirst';

export const GetComponenteColumns = ({
    onDelete,
    orderColumns,
    setCatalogSelect,
    showModal,
}: _GetComponenteColumnsProps) => {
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
                render: (row: _Componente) => (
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
        return {
            ...col,
            accessor: lowerFirst(col.nombre),
            header: col.field,
            width:
                col.nombre === 'Descripcion'
                    ? '240px'
                    : col.nombre === 'UsuarioCreo' ||
                        col.nombre === 'UsuarioModifico' ||
                        col.nombre === 'FechaCreo' ||
                        col.nombre === 'FechaModifico' ||
                        col.nombre === 'VolumenUnidadMedidaFk' ||
                        col.nombre === 'DiasConservacion'
                      ? '180px'
                      : col.nombre === 'ClaveAlterna'
                        ? '120px'
                        : col.nombre === 'ComponenteId' ||
                            col.nombre === 'Clave' ||
                            col.nombre === 'Densidad' ||
                            col.nombre === 'Check' ||
                            col.nombre === 'Activo'
                          ? '80px'
                          : '180px',
        };
    });

    return mapperColumns;
};
