import type {
    _NotificacionLeerTodasResponse,
    _NotificacionPlantilla,
    _NotificacionPlantillaRequest,
    _NotificacionPlantillaResponse,
} from 'models/general/notificacion';
import type {
    _FormNotificacionPlantilla,
    _SchemaNotificacionPlantilla,
} from 'pages/dashboard/notificaciones/schemaNotificacion';
import { formatDateTime } from 'src/utils/formatDates';
import { baseCatalogMapper } from 'src/utils/mappers/baseCatalogs';

export const notificacionesMapper = {
    fromApi: (
        response: _ResponseApiData<_NotificacionPlantillaResponse>,
    ): _ResponseApiData<_NotificacionPlantillaResponse> => ({
        data: {
            info: response.data.info,
            results: response.data.results.map((notificacion) => ({
                ...notificacion,
                fechaCreo: formatDateTime(notificacion.fechaCreo),
                fechaModifico: formatDateTime(notificacion.fechaModifico),
                idUsuarioCreo: notificacion.usuarioCreoFk,
                idUsuarioModifico: notificacion.usuarioModificoFk,
            })),
        },
        metadata: response.metadata ?? null,
    }),
    toApi: (data: _SchemaNotificacionPlantilla): _NotificacionPlantillaRequest => ({
        ...data,
        usuarioDestinoFk: data.usuarioDestinoFk ?? null,
        perfilDestinoFk: data.perfilDestinoFk ?? null,
        esProgramada: data.esProgramada ?? false,
    }),
    fromApiOrderColumns: baseCatalogMapper.fromApiOrderColumns,
};
