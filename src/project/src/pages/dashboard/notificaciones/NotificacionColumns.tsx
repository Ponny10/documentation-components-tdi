import Checkbox from 'components/CheckBox';
import { Svg } from 'components/Svg';
import lowerFirst from 'src/utils/lowerFirst';
import type { _GetNotificacionColumnsProps, _Notificacion } from 'models/dashboard/notificaciones';
import type { _NotificacionPlantilla } from 'models/general/notificacion';

export const GetNotificacionColumns = ({
    onDelete,
    orderColumns,
    setCatalogSelect,
    showModal,
}: _GetNotificacionColumnsProps) => {
    if (!orderColumns) return [];

    return [...orderColumns]
        .sort((a, b) => a.orden - b.orden)
        .map((column) => {
            if (column.nombre.toLowerCase() === 'acciones') {
                return {
                    ...column,
                    accessor: column.nombre,
                    header: column.field,
                    render: (row: _NotificacionPlantilla) => (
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

            if (['activa', 'esprogramada'].includes(column.nombre.toLowerCase())) {
                return {
                    ...column,
                    header: column.field,
                    render: (row: _NotificacionPlantilla) => {
                        if (column.nombre.toLowerCase() === 'activa') {
                            return (
                                <Checkbox
                                    checked={row.activa}
                                    disabled
                                    name={`activa-${row.notificacionPlantillaId}`}
                                />
                            );
                        }
                        if (column.nombre.toLowerCase() === 'esprogramada') {
                            return (
                                <Checkbox
                                    checked={row.esProgramada}
                                    disabled
                                    name={`esprogramada-${row.notificacionPlantillaId}`}
                                />
                            );
                        }
                    },
                };
            }

            return {
                ...column,
                accessor: lowerFirst(column.nombre),
                header: column.field,
                width:
                    column.nombre === 'Mensaje'
                        ? '360px'
                        : column.nombre === 'Titulo'
                          ? '240px'
                          : column.nombre.includes('Fecha')
                            ? '140px'
                            : '',
            };
        });
};
