import { Svg } from 'components/Svg';
import lowerFirst from 'src/utils/lowerFirst';
import type {
    _ConsultaExternaDonador,
    _GetConsultaExternaDonadorColumnsProps,
} from 'models/consultaExterna/consultaExternaDonador';

export const GetConsultaExternaDonadorColumns = ({
    orderColumns,
    setCatalogSelect,
    showModal,
}: _GetConsultaExternaDonadorColumnsProps) => {
    if (!orderColumns) return [];

    return [...orderColumns]
        .sort((a, b) => a.orden - b.orden)
        .map((column) => {
            if (column.nombre.toLowerCase() === 'acciones') {
                return {
                    ...column,
                    accessor: column.nombre,
                    header: column.field,
                    render: (donador: _ConsultaExternaDonador) => (
                        <Svg
                            className="fill-base-700 hover:fill-base-400 hover:cursor-pointer"
                            name="eye"
                            onClick={() => {
                                setCatalogSelect(donador);
                                showModal();
                            }}
                            size={20}
                        />
                    ),
                    width: '80px',
                };
            }

            return {
                ...column,
                accessor: lowerFirst(column.nombre),
                header: column.field,
                width:
                    column.nombre === 'DonadorId'
                        ? '80px'
                        : column.nombre.includes('Fecha')
                          ? '150px'
                          : column.nombre === 'Nombre' ||
                              column.nombre === 'ApPaterno' ||
                              column.nombre === 'ApMaterno'
                            ? '160px'
                            : '',
            };
        });
};
