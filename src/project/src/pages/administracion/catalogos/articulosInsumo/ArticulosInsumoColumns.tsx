import Checkbox from 'components/CheckBox';
import lowerFirst from 'src/utils/lowerFirst';
import { Svg } from 'components/Svg';
import type {
    _ArticulosInsumo,
    _GetArticulosInsumoColumnsProps,
} from 'models/administracion/catalogos/articulosInsumo';

export const GetArticulosInsumoColumns = ({
    onDelete,
    orderColumns,
    setCatalogSelect,
    showModal,
}: _GetArticulosInsumoColumnsProps) => {
    if (orderColumns === undefined) return [];

    const visibleColumnsOrder = [...orderColumns].sort((a, b) => a.orden - b.orden);

    return visibleColumnsOrder.map((col) => {
        if (col.nombre.toLowerCase() === 'acciones') {
            return {
                ...col,
                header: col.field,
                accessor: col.nombre,
                render: (row: _ArticulosInsumo) => (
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
                width: '80px',
            };
        }

        if (col.nombre === 'Activo' || col.nombre === 'UsarCaducidad') {
            return {
                ...col,
                header: col.field,
                render: (row: _ArticulosInsumo) => (
                    <Checkbox
                        name={col.field}
                        checked={Boolean(row[lowerFirst(col.nombre) as keyof _ArticulosInsumo])}
                    />
                ),
            };
        }

        return {
            ...col,
            accessor: lowerFirst(col.nombre),
            header: col.field,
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
};
