import lowerFirst from 'src/utils/lowerFirst';
import { normalizeColumnHeader } from 'src/utils/normalizeColumnHeader';
import { Svg } from 'components/Svg';
import type {
    _ControlCodigo,
    _GetControlCodigoColumnsProps,
} from 'models/administracion/catalogos/controlCodigo';

type GetControlCodigoColumnsInternalProps = _GetControlCodigoColumnsProps & {
    onOpenResultados: (prueba: _ControlCodigo) => void;
};

export const GetControlCodigoColumns = ({
    onDelete,
    onOpenResultados,
    orderColumns,
    setCatalogSelect,
    showModal,
}: GetControlCodigoColumnsInternalProps) => {
    if (orderColumns === undefined) return [];

    const visibleColumnsOrder = [...orderColumns].sort((a, b) => a.orden - b.orden);

    return visibleColumnsOrder.map((col) => {
        if (col.nombre.toLowerCase() === 'acciones') {
            return {
                ...col,
                header: normalizeColumnHeader(col.field),
                accessor: col.nombre,
                render: (row: _ControlCodigo) => (
                    <div className="flex space-x-2 px-1">
                        <Svg
                            className="fill-base-700 hover:fill-base-400 hover:cursor-pointer"
                            name="add"
                            onClick={() => onOpenResultados(row)}
                            size={20}
                        />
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
                width: '120px',
            };
        }

        return {
            ...col,
            accessor: lowerFirst(col.nombre),
            header: normalizeColumnHeader(col.field),
            width: col.nombre === 'Descripcion' ? '220px' : '',
        };
    });
};
