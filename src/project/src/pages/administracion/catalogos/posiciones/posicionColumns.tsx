
import lowerFirst from 'src/utils/lowerFirst';
import type {
    _GetPosicionColumnsProps,
    _Posicion,
} from 'models/administracion/catalogos/posiciones';

export const GetPosicionColumns = ({ orderColumns }: _GetPosicionColumnsProps) => {
    if (!orderColumns) return [];

    return [...orderColumns]
        .sort((a, b) => a.orden - b.orden)
        .map((column) => {
            return {
                ...column,
                accessor: lowerFirst(column.nombre),
                header: column.field,
                width: column.nombre === 'Descripcion' ? '240px' : '',
            };
        });
};
