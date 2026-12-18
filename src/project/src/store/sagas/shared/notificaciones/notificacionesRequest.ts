import type {
    _NotificacionLeerResponse,
    _NotificacionLeerTodasResponse,
    _NotificacionLog,
} from 'models/general/notificacion';
import { requestApi } from 'src/utils/requestAPI';

export const notificacionesRequest = {
    leerTodas: async (): Promise<_ResponseApi<_NotificacionLeerTodasResponse>> =>
        requestApi({
            method: 'PUT',
            target: 'api/NotificacionLog/LeerTodas',
        }),
    leerNotificacion: async (
        notificacionLogId: number,
    ): Promise<_ResponseApi<_NotificacionLeerResponse>> =>
        requestApi({
            method: 'PUT',
            target: `api/NotificacionLog/${notificacionLogId}/Leer`,
        }),
    misNotificaciones: async (): Promise<_ResponseApi<_NotificacionLog[]>> =>
        requestApi({
            method: 'GET',
            target: 'api/NotificacionLog/MisNotificaciones',
        }),
};
