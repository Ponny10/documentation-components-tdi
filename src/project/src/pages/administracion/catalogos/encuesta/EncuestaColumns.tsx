import { Svg } from 'components/Svg';
import type { _Encuesta, _GetEncuestaColumnsProps } from 'models/administracion/catalogos/encuesta';
import lowerFirst from 'src/utils/lowerFirst';
import { actions } from 'store/slices';

export const GetEncuestaColumns = ({
    dispatch,
    onDelete,
    orderColumns,
    setCatalogSelect,
    showModal,
}: _GetEncuestaColumnsProps) => {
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
                render: (row: _Encuesta) => (
                    <div className="flex space-x-2 px-1">
                        <Svg
                            className="fill-base-700 hover:fill-base-400 hover:cursor-pointer"
                            name="pencil"
                            onClick={() => {
                                setCatalogSelect(row);
                                dispatch(
                                    actions.administracion.catalogos.encuestaActions.setIsEncuestaInnerCRUDOpen(
                                        true,
                                    ),
                                );
                                dispatch(
                                    actions.administracion.catalogos.encuestaActions.setReadOnlyEncuestaInnerCRUD(
                                        false,
                                    ),
                                );
                                dispatch(
                                    actions.administracion.catalogos.encuestaActions.getCompleteEncuesta(
                                        row.encuestaId,
                                    ),
                                );
                            }}
                            size={20}
                        />
                        <Svg
                            className="fill-base-700 hover:fill-base-400 hover:cursor-pointer"
                            name="eye"
                            onClick={() => {
                                setCatalogSelect(row);
                                dispatch(
                                    actions.administracion.catalogos.encuestaActions.setIsEncuestaInnerCRUDOpen(
                                        true,
                                    ),
                                );
                                dispatch(
                                    actions.administracion.catalogos.encuestaActions.setReadOnlyEncuestaInnerCRUD(
                                        true,
                                    ),
                                );
                                dispatch(
                                    actions.administracion.catalogos.encuestaActions.getCompleteEncuesta(
                                        row.encuestaId,
                                    ),
                                );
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
                    : col.nombre === 'UsuarioCreo' || col.nombre === 'UsuarioModifico'
                      ? '180px'
                      : col.nombre === 'FechaCreo' || col.nombre === 'FechaModifico'
                        ? '120px'
                        : '',
        };
    });

    return mapperColumns;
};
