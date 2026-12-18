import { Svg } from 'components/Svg';
import type {
    _GetIrradiacionColumnsProps,
    _Irradiacion,
} from 'models/administracion/catalogos/irradiaciones';
import lowerFirst from 'src/utils/lowerFirst';

export const GetIrradiacionColumns = ({
    onDelete,
    orderColumns,
    setCatalogSelect,
    showModal,
}: _GetIrradiacionColumnsProps) => {
    if (!orderColumns) return [];

    return [...orderColumns]
        .sort((a, b) => a.orden - b.orden)
        .map((column) => {
            if (column.nombre.toLowerCase() === 'acciones') {
                return {
                    ...column,
                    accessor: column.nombre,
                    header: column.field,
                    render: (row: _Irradiacion) => (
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
                ...column,
                accessor: lowerFirst(column.nombre),
                header: column.field,
                width: column.nombre === 'Descripcion' ? '240px' : '',
            };
        });
};
