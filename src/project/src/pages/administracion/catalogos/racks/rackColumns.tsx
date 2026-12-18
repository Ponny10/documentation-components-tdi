import { actions } from 'store/slices';
import lowerFirst from 'src/utils/lowerFirst';
import { Svg } from 'components/Svg';
import type { _GetRackColumnsProps, _Rack } from 'models/administracion/catalogos/racks';

export const GetRackColumns = ({
    dispatch,
    orderColumns,
}: _GetRackColumnsProps) => {
    if (!orderColumns) return [];

    return [...orderColumns]
        .sort((a, b) => a.orden - b.orden)
        .map((column) => {
            if (column.nombre.toLowerCase() === 'acciones') {
                return {
                    ...column,
                    accessor: column.nombre,
                    header: column.field,
                    render: (row: _Rack) => (
                        <div className="flex space-x-2 px-1">
                            <Svg
                                className="fill-base-700 hover:fill-base-400 hover:cursor-pointer"
                                name="eye"
                                onClick={() => {
                                    dispatch(
                                        actions.administracion.catalogos.racksActions.getRackById(
                                            row.rackId,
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
            };
        });
};
