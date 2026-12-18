import { Svg } from 'components/Svg';
import lowerFirst from 'src/utils/lowerFirst';
import type { _GetCrearReservacionColumnsProps } from 'models/bancoDeSangre/reservaciones';
import type { _Fragmentacion } from 'models/bancoDeSangre/fragmentaciones';

export const GetCrearReservacionColumns = ({
    orderColumns,
    onDelete,
}: _GetCrearReservacionColumnsProps) => {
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
                render: (row: Partial<_Fragmentacion>) => (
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
            width:
                col.nombre === 'UnidadMedica' || col.nombre === 'Componente'
                    ? '200px'
                    : col.nombre === 'UsuarioAgrego'
                      ? '180px'
                      : '',
        };
    });

    return mapperColumns;
};
