import lowerFirst from 'src/utils/lowerFirst';
import { Svg } from 'components/Svg';
import type { _Paciente, _GetPacienteColumnsProps } from 'models/administracion/catalogos/paciente';
import { formatDate, formatDateTime } from 'src/utils/formatDates';

export const GetPacienteColumns = ({
    orderColumns,
    onDelete,
    setCatalogSelect,
    showModal,
}: _GetPacienteColumnsProps) => {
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
                render: (row: _Paciente) => (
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
        if (col.nombre === 'FechaCreo') {
            return {
                ...col,
                accessor: col.nombre,
                header: col.field,
                render: (row: _Paciente) => (row.fechaCreo ? formatDateTime(row.fechaCreo) : '---'),
            };
        }
        if (col.nombre === 'FechaModifico') {
            return {
                ...col,
                accessor: col.nombre,
                header: col.field,
                render: (row: _Paciente) =>
                    row.fechaModifico ? formatDateTime(row.fechaModifico) : '---',
            };
        }
        if (col.nombre === 'FechaNacimiento') {
            return {
                ...col,
                accessor: col.nombre,
                header: col.field,
                render: (row: _Paciente) =>
                    row.fechaNacimiento ? formatDate(row.fechaNacimiento) : '---',
            };
        }
        return {
            ...col,
            accessor: lowerFirst(col.nombre),
            header: col.field,
            width:
                col.nombre.toLowerCase() === 'descripcion'
                    ? '240px'
                    : col.nombre.toLowerCase().includes('usuario')
                      ? '120px'
                      : '',
        };
    });

    return mapperColumns;
};
