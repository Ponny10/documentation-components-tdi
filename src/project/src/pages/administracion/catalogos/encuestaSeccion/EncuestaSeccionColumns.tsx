import lowerFirst from 'src/utils/lowerFirst';
import { Svg } from 'components/Svg';
import type {
    _EncuestaSeccion,
    _GetEncuestaSeccionColumnsProps,
} from 'models/administracion/catalogos/encuestaSeccion';

export const GetEncuestaSeccionColumns = ({
    onDelete,
    orderColumns,
    setCatalogSelect,
    showModal,
}: _GetEncuestaSeccionColumnsProps) =>
    [...(orderColumns ?? [])]
        .sort((a, b) => a.orden - b.orden)
        .map((col) => {
            if (col.nombre.toLowerCase() === 'acciones') {
                return {
                    ...col,
                    header: col.field,
                    accessor: col.nombre,
                    width: '80px',
                    render: (row: _EncuestaSeccion) => (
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
                };
            }
            const accessor = lowerFirst(col.nombre);
            return {
                ...col,
                accessor:
                    accessor === 'usuarioCreoFk'
                        ? 'idUsuarioCreo'
                        : accessor === 'usuarioModificoFk'
                          ? 'idUsuarioModifico'
                          : accessor === 'encuestaFk'
                            ? 'encuesta'
                            : accessor === 'sexoFk'
                              ? 'sexo'
                              : accessor,
                header: col.field,
            };
        });
