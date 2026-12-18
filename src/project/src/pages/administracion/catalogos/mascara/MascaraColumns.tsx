import lowerFirst from 'src/utils/lowerFirst';
import { Svg } from 'components/Svg';
import type { _GetMascaraColumnsProps, _Mascara } from 'models/administracion/catalogos/mascara';

type _GetMascaraColumnsExtendedProps = _GetMascaraColumnsProps & {
    onManageDetalles: (row: _Mascara) => void;
};

export const GetMascaraColumns = ({
    onDelete,
    onManageDetalles,
    orderColumns,
    setCatalogSelect,
    showModal,
}: _GetMascaraColumnsExtendedProps) => {
    const fallbackColumns = [
        {
            accessor: 'mascaraId',
            header: 'Id',
            nombre: 'MascaraId',
            width: '90px',
        },
        {
            accessor: 'acciones',
            field: 'Acciones',
            header: 'Acciones',
            nombre: 'Acciones',
            width: '120px',
        },
        {
            accessor: 'clave',
            header: 'Clave',
            nombre: 'Clave',
            width: '140px',
        },
        {
            accessor: 'descripcion',
            header: 'Descripción',
            nombre: 'Descripcion',
            width: '240px',
        },
        {
            accessor: 'longitud',
            header: 'Longitud',
            nombre: 'Longitud',
            width: '140px',
        },
        {
            accessor: 'usuarioCreo',
            header: 'Usuario Creó',
            nombre: 'UsuarioCreo',
            width: '180px',
        },
        {
            accessor: 'fechaCreo',
            header: 'Fecha Creación',
            nombre: 'FechaCreo',
            width: '140px',
        },
        {
            accessor: 'usuarioModifico',
            header: 'Usuario Modificó',
            nombre: 'UsuarioModifico',
            width: '180px',
        },
        {
            accessor: 'fechaModifico',
            header: 'Fecha Modificación',
            nombre: 'FechaModifico',
            width: '140px',
        },
    ];

    const visibleColumnsOrder =
        orderColumns && orderColumns.length > 0
            ? [...orderColumns].sort((a, b) => a.orden - b.orden)
            : fallbackColumns;

    return visibleColumnsOrder.map((col) => {
        if (col.nombre.toLowerCase() === 'acciones') {
            return {
                ...col,
                accessor: col.nombre,
                header: col.field ?? col.header,
                render: (row: _Mascara) => (
                    <div className="flex space-x-2 px-1">
                        <Svg
                            className="fill-base-700 hover:fill-base-400 hover:cursor-pointer"
                            name="pencil"
                            onClick={() => {
                                setCatalogSelect(row);
                                showModal();
                            }}
                            size={20}
                            tooltip="Editar máscara"
                        />
                        <Svg
                            className="fill-base-700 hover:fill-base-400 hover:cursor-pointer"
                            name="control_mascara"
                            onClick={() => onManageDetalles(row)}
                            size={20}
                            tooltip="Administrar detalles"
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
                            tooltip="Eliminar máscara"
                        />
                    </div>
                ),
                width: '120px',
            };
        }

        return {
            ...col,
            accessor: ('accessor' in col ? col.accessor : undefined) ?? lowerFirst(col.nombre),
            header: col.field ?? col.header,
            width:
                col.nombre === 'Descripcion'
                    ? '240px'
                    : col.nombre === 'UsuarioCreo' || col.nombre === 'UsuarioModifico'
                      ? '180px'
                      : col.nombre === 'FechaCreo' || col.nombre === 'FechaModifico'
                        ? '120px'
                        : '140px',
        };
    });
};
