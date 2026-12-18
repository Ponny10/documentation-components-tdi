import type {
    _NotificacionPlantillaRequest,
    _NotificacionPlantillaResponse,
} from 'models/general/notificacion';
import { catalogRequestFactoryApiCall } from 'store/sagas/administracion/catalogos/baseCatalog/catalogRequestFactoryApiCall';

export const notificacionesRequest = catalogRequestFactoryApiCall<
    _NotificacionPlantillaRequest,
    _NotificacionPlantillaResponse
>({
    baseUrl: 'api/NotificacionPlantilla',
    searchUrl: () => 'api/NotificacionPlantilla/Search',
});
