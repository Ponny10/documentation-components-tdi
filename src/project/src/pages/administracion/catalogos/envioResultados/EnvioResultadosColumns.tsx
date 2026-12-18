import lowerFirst from 'src/utils/lowerFirst';
import type {
    _EnvioResultados,
    _GetEnvioResultadosColumnsProps,
} from 'models/administracion/catalogos/envioResultados';
import Button from 'components/Button';

export const GetEnvioResultadosColumns = ({
    orderColumns,
    setCatalogSelect,
    showModal,
}: _GetEnvioResultadosColumnsProps) => {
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
                render: (row: _EnvioResultados) => (
                    <div className="flex space-x-2 px-1">
                        <Button
                            color="primary"
                            size="sm"
                            className="hover:cursor-pointer"
                            onClick={() => {
                                setCatalogSelect(row);
                                showModal();
                            }}>
                            Detalles
                        </Button>
                    </div>
                ),
                width: '80px',
            };
        }

        if (col.nombre === 'Validado') {
            return {
                ...col,
                header: col.field,
                render: (row: _EnvioResultados) => (row.validado ? 'Si' : 'No'),
            };
        }

        if (col.nombre === 'Rechazado') {
            return {
                ...col,
                header: col.field,
                render: (row: _EnvioResultados) => (row.rechazado ? 'Si' : 'No'),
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
