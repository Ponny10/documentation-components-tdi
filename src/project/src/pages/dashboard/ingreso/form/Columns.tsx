import lowerFirst from 'src/utils/lowerFirst';
import { Svg } from 'components/Svg';
import type { _Donador, _Paciente } from 'models/dashboard/ingreso/FormIngreso';
import type { _OrderColumns } from 'models/administracion/catalogos/baseCatalog';
import type { useDispatch } from 'react-redux';
import { formatDate, formatDateTime } from 'src/utils/formatDates';

export type _GetDonadorColumnsProps = {
    orderColumns: _OrderColumns[];
    requestValidDonador: (donador: _Donador) => void;
    dispatch: ReturnType<typeof useDispatch>;
};

export type _GetPacienteColumnsProps = {
    orderColumns: _OrderColumns[];
    selectPaciente: (paciente: _Paciente) => void;
};

export const GetDonadorColumns = ({
    orderColumns,
    requestValidDonador,
}: _GetDonadorColumnsProps) => {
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
                render: (row: _Donador) => (
                    <div className="flex space-x-2 px-1">
                        <Svg
                            className="fill-base-700 hover:fill-base-400 hover:cursor-pointer"
                            name="check2_all"
                            onClick={() => {
                                requestValidDonador(row);
                            }}
                            size={20}
                        />
                    </div>
                ),
                width: '80px',
            };
        }
        if (col.nombre === 'FechaNacimiento') {
            return {
                ...col,
                header: col.field,
                accessor: col.nombre,
                render: (row: _Donador) => row.fechaNacimiento && formatDate(row.fechaNacimiento),
            };
        }
        if (col.nombre === 'FechaCreo') {
            return {
                ...col,
                header: col.field,
                accessor: col.nombre,
                render: (row: _Donador) => row.fechaCreo && formatDateTime(row.fechaCreo),
            };
        }
        if (col.nombre === 'FechaModifico') {
            return {
                ...col,
                header: col.field,
                accessor: col.nombre,
                render: (row: _Donador) => row.fechaModifico && formatDateTime(row.fechaModifico),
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

export const GetPacienteColumns = ({ orderColumns, selectPaciente }: _GetPacienteColumnsProps) => {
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
                            name="check2_all"
                            onClick={() => selectPaciente(row)}
                            size={20}
                        />
                    </div>
                ),
                width: '80px',
            };
        }

        if (col.nombre === 'FechaNacimiento') {
            return {
                ...col,
                header: col.field,
                accessor: col.nombre,
                render: (row: _Paciente) => row.fechaNacimiento && formatDate(row.fechaNacimiento),
            };
        }
        if (col.nombre === 'FechaCreo') {
            return {
                ...col,
                header: col.field,
                accessor: col.nombre,
                render: (row: _Paciente) => row.fechaCreo && formatDateTime(row.fechaCreo),
            };
        }
        if (col.nombre === 'FechaDefuncion') {
            return {
                ...col,
                header: col.field,
                accessor: col.nombre,
                render: (row: _Paciente) => row.fechaDefuncion && formatDate(row.fechaDefuncion),
            };
        }
        if (col.nombre === 'FechaModifico') {
            return {
                ...col,
                header: col.field,
                accessor: col.nombre,
                render: (row: _Paciente) => row.fechaModifico && formatDateTime(row.fechaModifico),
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
