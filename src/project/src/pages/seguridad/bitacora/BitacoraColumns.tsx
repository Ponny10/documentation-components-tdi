import { Svg } from 'components/Svg';
import type { _Bitacora, _GetBitacoraColumns } from 'models/seguridad/bitacora';
import lowerFirst from 'src/utils/lowerFirst';

export const GetBitacoraColumns = ({
    orderColumns,
    setCatalogSelect,
    showModal,
}: _GetBitacoraColumns) => {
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
                render: (row: _Bitacora) => (
                    <div className="flex space-x-2 px-1">
                        <Svg
                            className="fill-base-700 hover:fill-base-400 hover:cursor-pointer"
                            name="house"
                            onClick={() => {
                                setCatalogSelect(row);
                                showModal();
                            }}
                            size={20}
                        />
                    </div>
                ),
            };
        }
        return {
            ...col,
            accessor: lowerFirst(col.nombre),
            header: col.field,
            width:
                col.nombre.toLowerCase() === 'descripcion'
                    ? '240px'
                    : col.nombre.toLowerCase().includes('usuario') ||
                        col.nombre.toLowerCase() === 'endpoint'
                      ? '120px'
                      : '',
        };
    });

    return mapperColumns;
};
