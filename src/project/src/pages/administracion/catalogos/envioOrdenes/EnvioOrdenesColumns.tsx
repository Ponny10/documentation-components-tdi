import lowerFirst from 'src/utils/lowerFirst';
import { Svg } from 'components/Svg';
import type {
    _EnvioOrdenes,
    _GetEnvioOrdenesColumnsProps,
} from 'models/administracion/catalogos/envioOrdenes';

export const GetEnvioOrdenesColumns = ({
    orderColumns,
    setCatalogSelect,
    showModal,
}: _GetEnvioOrdenesColumnsProps) => {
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
                render: (row: _EnvioOrdenes) => (
                    <div className="flex space-x-2 px-1">
                        <Svg
                            name="list"
                            onClick={() => {
                                setCatalogSelect(row);
                                showModal();
                            }}
                            size={20}
                            tooltip='Detalles'
                        />
                    </div>
                ),
                width: '80px',
            };
        }

        return {
            ...col,
            header: col.field,
            accessor: lowerFirst(col.nombre),
            width:
                col.nombre === 'Descripcion'
                    ? '240px'
                    : col.nombre === 'UsuarioCreo' || col.nombre === 'UsuarioModifico'
                        ? '180px'
                        : col.nombre === 'FechaCreo' || col.nombre === 'FechaModifico'
                            ? '120px'
                            : '',
        };
    });

    return mapperColumns;
};
