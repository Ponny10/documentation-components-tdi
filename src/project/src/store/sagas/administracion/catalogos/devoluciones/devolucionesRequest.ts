import { catalogRequestFactoryApiCall } from '../baseCatalog/catalogRequestFactoryApiCall';
import type {
    _DevolucionesRequest,
    _DevolucionesResponse,
} from 'models/administracion/catalogos/devoluciones';

export const devolucionRequest = catalogRequestFactoryApiCall<
    _DevolucionesRequest,
    _DevolucionesResponse
>({
    baseUrl: 'api/Devolucion',
    comboUrl: () => `api/Devolucion/Combo`,
    searchUrl: () => `api/Devolucion/Search`,
});
