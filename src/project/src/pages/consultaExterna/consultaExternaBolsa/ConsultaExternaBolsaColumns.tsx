import { Svg } from 'components/Svg';
import lowerFirst from 'src/utils/lowerFirst';
import type {
    _ConsultaExternaBolsa,
    _GetConsultaExternaBolsaColumnsProps,
} from 'models/consultaExterna/consultaExternaBolsa';

const booleanFields = ['check', 'combinada', 'dificultad', 'doblePuncion'];

export const GetConsultaExternaBolsaColumns = ({
    orderColumns,
    setCatalogSelect,
    showModal,
}: _GetConsultaExternaBolsaColumnsProps) => {
    if (!orderColumns) return [];

    return [...orderColumns]
        .sort((a, b) => a.orden - b.orden)
        .map((column) => {
            if (column.nombre.toLowerCase() === 'acciones') {
                return {
                    ...column,
                    accessor: column.nombre,
                    header: column.field,
                    render: (bolsa: _ConsultaExternaBolsa) => (
                        <Svg
                            className="fill-base-700 hover:fill-base-400 hover:cursor-pointer"
                            name="eye"
                            onClick={() => {
                                setCatalogSelect(bolsa);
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
                    ? (bolsa: _ConsultaExternaBolsa) => {
                          const value = bolsa[accessor as keyof _ConsultaExternaBolsa];
                          return value === null ? 'Sin registro' : value ? 'Sí' : 'No';
                      }
                    : undefined,
                width:
                    column.nombre === 'BolsaId'
                        ? '80px'
                        : column.nombre.includes('Fecha')
                          ? '150px'
                          : column.nombre === 'Anticoagulante' || column.nombre === 'EventoAdverso'
                            ? '220px'
                            : '',
            };
        });
};
