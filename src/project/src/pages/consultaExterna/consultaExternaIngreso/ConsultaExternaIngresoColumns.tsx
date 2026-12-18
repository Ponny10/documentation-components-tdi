import { Svg } from 'components/Svg';
import lowerFirst from 'src/utils/lowerFirst';
import type {
    _ConsultaExternaIngreso,
    _GetConsultaExternaIngresoColumnsProps,
} from 'models/consultaExterna/consultaExternaIngreso';

const booleanFields = ['bolsaDescartada', 'externo', 'fraccionado', 'puestoSangrado'];

export const GetConsultaExternaIngresoColumns = ({
    orderColumns,
    setCatalogSelect,
    showModal,
}: _GetConsultaExternaIngresoColumnsProps) => {
    if (!orderColumns) return [];

    return [...orderColumns]
        .sort((a, b) => a.orden - b.orden)
        .map((column) => {
            if (column.nombre.toLowerCase() === 'acciones') {
                return {
                    ...column,
                    accessor: column.nombre,
                    header: column.field,
                    render: (ingreso: _ConsultaExternaIngreso) => (
                        <Svg
                            className="fill-base-700 hover:fill-base-400 hover:cursor-pointer"
                            name="eye"
                            onClick={() => {
                                setCatalogSelect(ingreso);
                                showModal();
                            }}
                            size={20}
                            tooltip="Visualizar"
                        />
                    ),
                    width: '80px',
                };
            }

            const accessor = lowerFirst(column.nombre);

            return {
                ...column,
                accessor,
                header: column.field,
                render: booleanFields.includes(accessor)
                    ? (ingreso: _ConsultaExternaIngreso) =>
                          ingreso[accessor as keyof _ConsultaExternaIngreso] ? 'Sí' : 'No'
                    : undefined,
                width:
                    column.nombre === 'IngresoId'
                        ? '80px'
                        : column.nombre.includes('Fecha')
                          ? '150px'
                          : column.nombre === 'Donador' || column.nombre === 'Paciente'
                            ? '220px'
                            : '',
            };
        });
};
