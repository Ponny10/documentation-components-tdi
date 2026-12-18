import { actions } from 'store/slices';
import lowerFirst from 'src/utils/lowerFirst';
import { Svg } from 'components/Svg';
import type { _GetTanqueColumnsProps, _Tanque } from 'models/administracion/catalogos/tanques';

export const GetTanqueColumns = ({
    dispatch,
    orderColumns,
}: _GetTanqueColumnsProps) => {
    if (!orderColumns) return [];

    return [...orderColumns]
        .sort((a, b) => a.orden - b.orden)
        .map((column) => {
            if (column.nombre.toLowerCase() === 'acciones') {
                return {
                    ...column,
                    header: column.field,
                    accessor: column.nombre,
                    render: (row: _Tanque) => (
                        <div className="flex space-x-2 px-1">
                            <Svg
                                className="fill-base-700 hover:fill-base-400 hover:cursor-pointer"
                                name="eye"
                                onClick={() => {
                                    dispatch(
                                        actions.administracion.catalogos.tanquesActions.getTanqueById(
                                            row.tanqueId,
                                        ),
                                    );
                                }}
                                size={20}
                            />
                        </div>
                    ),
                    width: '80px',
                };
            }

            return {
                ...column,
                accessor: lowerFirst(column.nombre),
                header: column.field,
                width: column.nombre === 'Descripcion' ? '240px' : '',
            };
        });
};
