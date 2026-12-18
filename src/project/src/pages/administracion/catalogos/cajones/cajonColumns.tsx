import lowerFirst from 'src/utils/lowerFirst';
import type { _Cajon, _GetCajonColumnsProps } from 'models/administracion/catalogos/cajones';

export const GetCajonColumns = ({
    orderColumns,
}: _GetCajonColumnsProps) => {
    if (!orderColumns) return [];

    return [...orderColumns]
        .sort((a, b) => a.orden - b.orden)
        .map((column) => {
            return {
                ...column,
                accessor: lowerFirst(column.nombre),
                header: column.field,
                width:
                    column.nombre === 'Descripcion'
                        ? '240px'
                        : column.nombre === 'UsuarioCreo' || column.nombre === 'UsuarioModifico'
                            ? '180px'
                            : column.nombre === 'FechaCreo' || column.nombre === 'FechaModifico'
                                ? '120px'
                                : '',
            };
        });
};
