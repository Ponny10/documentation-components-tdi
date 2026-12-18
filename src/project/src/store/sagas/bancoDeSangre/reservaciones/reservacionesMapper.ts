import { baseCatalogMapper } from 'src/utils/mappers/baseCatalogs';
import { formatDate, formatDateTime } from 'src/utils/formatDates';
import type { _ReservacionResponse, _Reservacion } from 'models/bancoDeSangre/reservaciones';

const { fromApiOrderColumns } = baseCatalogMapper;

export const reservacionesMapper = {
    fromApi: (data: _ResponseApiData<_ReservacionResponse>): _ResponseApiData<_Reservacion> => ({
        data: {
            info: data.data.info,
            results: data.data.results.map((value) => ({
                ...value,
                idUsuarioCreo: value.usuarioCreoFk,
                idUsuarioModifico: value.usuarioModificoFk,
                fechaCreo: value.fechaCreo && formatDateTime(value.fechaCreo),
                fechaModifico: value.fechaModifico && formatDateTime(value.fechaModifico),
                fechaCaducidad: formatDate(value.fechaCaducidad),
            })),
        },
        metadata: data.metadata ?? null,
    }),
    fromApiOrderColumns,
};
