import lowerFirst from 'src/utils/lowerFirst';
import { Svg } from 'components/Svg';
import type {
    _GetTipoExtraccionColumnsProps,
    _TipoExtraccion,
} from 'models/administracion/catalogos/tipoExtraccion';
import Checkbox from 'components/CheckBox';

export const GetTipoExtraccionColumns = ({
    onDelete,
    orderColumns,
    setCatalogSelect,
    showModal,
}: _GetTipoExtraccionColumnsProps) => {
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
                render: (row: _TipoExtraccion) => (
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

        if (col.nombre.toLocaleLowerCase() === 'SerologiaPrevia'.toLocaleLowerCase()) {
            return {
                ...col,
                header: col.field,
                accessor: col.nombre,
                render: (row: _TipoExtraccion) => (
                    <div className="flex space-x-2 px-1 justify-center">
                        <Checkbox name={col.field} checked={row.serologiaPrevia} />
                    </div>
                ),
            };
        }

        if (col.nombre.toLocaleLowerCase() === 'ConfirmarBolsa'.toLocaleLowerCase()) {
            return {
                ...col,
                header: col.field,
                accessor: col.nombre,
                render: (row: _TipoExtraccion) => (
                    <div className="flex space-x-2 px-1 justify-center">
                        <Checkbox name={col.field} checked={row.confirmarBolsa} />
                    </div>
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

    return mapperColumns;
};
