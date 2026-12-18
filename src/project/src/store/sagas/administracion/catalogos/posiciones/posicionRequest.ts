import type {
    _PosicionRequest,
    _PosicionResponse,
} from 'models/administracion/catalogos/posiciones';
import { catalogRequestFactoryApiCall } from '../baseCatalog/catalogRequestFactoryApiCall';

export const posicionRequest = catalogRequestFactoryApiCall<_PosicionRequest, _PosicionResponse>({
    baseUrl: 'api/Posiciones',
    searchUrl: () => 'api/Posiciones/Search',
});
