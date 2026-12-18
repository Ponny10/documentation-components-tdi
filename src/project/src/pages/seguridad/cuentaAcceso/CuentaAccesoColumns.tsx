import Checkbox from 'components/CheckBox';
import { Svg } from 'components/Svg';
import type { _CuentaAcceso, _GetCuentaAccesoColumnsProps } from 'models/seguridad/cuentaAcceso';
import lowerFirst from 'src/utils/lowerFirst';

export const GetCuentaAccesoColumns = ({
    onDelete: _onDelete,
    orderColumns,
    setCatalogSelect,
    showModal,
}: _GetCuentaAccesoColumnsProps) => {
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
                render: (row: _CuentaAcceso) => (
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
                    </div>
                ),
                width: '80px',
            };
        }

        if (col.nombre === 'Activo') {
            return {
                ...col,
                header: col.field,
                render: (row: _CuentaAcceso) => <Checkbox name={col.field} checked={row.activo} />,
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

    return mapperColumns;
};
