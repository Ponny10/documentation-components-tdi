import { Svg } from 'components/Svg';
import lowerFirst from 'src/utils/lowerFirst';
import type {
    _DevolucionComponenteFragmentacion,
    _GetCrearDevolucionComponentesColumnsProps,
} from 'models/bancoDeSangre/devolucionComponentes';

export const GetCrearDevolucionComponentesColumns = ({
    orderColumns,
    onDelete,
    isReadOnly,
}: _GetCrearDevolucionComponentesColumnsProps) => {
    if (orderColumns === undefined) {
        return [];
    }

    const visibleColumnsOrder = [...orderColumns]
        .filter((col) => !(isReadOnly && col.nombre.toLowerCase() === 'acciones'))
        .sort((a, b) => a.orden - b.orden);

    const mapperColumns = visibleColumnsOrder.map((col) => {
        if (col.nombre.toLowerCase() === 'acciones') {
            return {
                ...col,
                header: col.field,
                accessor: col.nombre,
                render: (row: _DevolucionComponenteFragmentacion) => (
                    <div className="flex space-x-2 px-1">
                        <Svg
                            className="fill-base-700 hover:fill-base-400 hover:cursor-pointer"
                            name="x"
                            onClick={() => onDelete(row)}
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
            width: col.nombre === 'Componente' || col.nombre === 'DevolucionMotivos' ? '200px' : '',
        };
    });

    return mapperColumns;
};
