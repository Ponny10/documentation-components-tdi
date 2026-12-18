import { formatDateTime } from 'utils/formatDates';
import lowerFirst from 'src/utils/lowerFirst';
import { normalizeColumnHeader } from 'src/utils/normalizeColumnHeader';
import { Svg } from 'components/Svg';
import type { _Control, _GetControlColumnsProps } from 'models/administracion/catalogos/control';

type GetControlColumnsInternalProps = _GetControlColumnsProps & {
    onOpenPruebas: (control: _Control) => void;
};

export const GetControlColumns = ({
    onDelete,
    onOpenPruebas,
    orderColumns,
    setCatalogSelect,
    showModal,
}: GetControlColumnsInternalProps) => {
    if (orderColumns === undefined) return [];

    const visibleColumnsOrder = [...orderColumns].sort((a, b) => a.orden - b.orden);

    return visibleColumnsOrder.map((col) => {
        if (col.nombre.toLowerCase() === 'acciones') {
            return {
                ...col,
                header: normalizeColumnHeader(col.field),
                accessor: col.nombre,
                render: (row: _Control) => (
                    <div className="flex space-x-2 px-1">
                        <Svg
                            className="fill-base-700 hover:fill-base-400 hover:cursor-pointer"
                            name="add"
                            onClick={() => onOpenPruebas(row)}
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
            render:
                lowerFirst(col.nombre) === 'fechaCaducidad'
                    ? (row: _Control) => formatDateTime(row.fechaCaducidad)
                    : undefined,
            header: normalizeColumnHeader(col.field),
            width: col.nombre === 'Descripcion' ? '220px' : '',
        };
    });
};
