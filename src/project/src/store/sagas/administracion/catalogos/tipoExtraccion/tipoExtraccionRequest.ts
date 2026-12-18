import { catalogRequestFactoryApiCall } from '../baseCatalog/catalogRequestFactoryApiCall';
import type {
    _TipoExtraccionRequest,
    _TipoExtraccionResponse,
} from 'models/administracion/catalogos/tipoExtraccion';

export const tipoExtraccionRequest = catalogRequestFactoryApiCall<
    _TipoExtraccionRequest,
    _TipoExtraccionResponse
>({
    baseUrl: 'api/TipoExtraccion',
    comboUrl: () => 'api/TipoExtraccion/Combo/',
    searchUrl: () => 'api/TipoExtraccion/Search/',
});
