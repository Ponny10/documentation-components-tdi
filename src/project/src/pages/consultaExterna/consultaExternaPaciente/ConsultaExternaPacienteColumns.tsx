import { Svg } from 'components/Svg';
import type {
    _ConsultaExternaPaciente,
    _GetConsultaExternaPacienteColumnsProps,
} from 'models/consultaExterna/consultaExternaPaciente';
import lowerFirst from 'src/utils/lowerFirst';

export const GetConsultaExternaPacienteColumns = ({
    orderColumns,
    setCatalogSelect,
    showModal,
}: _GetConsultaExternaPacienteColumnsProps) => {
    if (orderColumns === undefined) {
        return [];
    }

    const visibleColumnsOrder = [...orderColumns].sort((a, b) => a.orden - b.orden);

    return visibleColumnsOrder.map((col) => {
        if (col.nombre.toLowerCase() === 'acciones') {
            return {
                ...col,
                header: col.field,
                accessor: col.nombre,
                render: (row: _ConsultaExternaPaciente) => (
                    <div className="flex space-x-2 px-1">
                        <Svg
                            className="fill-base-700 hover:fill-base-400 hover:cursor-pointer"
                            name="eye"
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

        return {
            ...col,
            accessor: lowerFirst(col.nombre),
            header: col.field,
            width:
                col.nombre === 'PacienteId'
                    ? '80px'
                    : col.nombre === 'FechaNacimiento'
                        ? '150px'
                        : col.nombre === 'TipoDerechoHabiente'
                            ? '170px'
                            : col.nombre === 'Nombre' ||
                                col.nombre === 'ApPaterno' ||
                                col.nombre === 'ApMaterno'
                                ? '160px'
                                : col.nombre === 'Nss' || col.nombre === 'Telefono'
                                    ? '140px'
                                    : '',
        };
    });
};
