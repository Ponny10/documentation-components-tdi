import { Svg } from 'components/Svg';
import type {
    _Localidad,
    _GetLocalidadColumnsProps,
} from 'models/administracion/catalogos/localidad';
import lowerFirst from 'src/utils/lowerFirst';

export const GetLocalidadColumns = ({
    onDelete,
    orderColumns,
    setCatalogSelect,
    showModal,
}: _GetLocalidadColumnsProps) => {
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
                render: (row: _Localidad) => (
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
        return {
            ...col,
            accessor: lowerFirst(col.nombre),
            header: col.field,
            width:
                col.nombre.toLowerCase() === 'descripcion' || col.nombre.toLowerCase() === 'nombre'
                    ? '240px'
                    : col.nombre.toLowerCase().includes('usuario')
                      ? '120px'
                      : '',
        };
    });

    return mapperColumns;
};
