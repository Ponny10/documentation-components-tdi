import type { _OrderColumnsRequest } from 'models/administracion/catalogos/baseCatalog';
import { catalogRequestFactoryApiCall } from '../baseCatalog/catalogRequestFactoryApiCall';
import type {
    _UnidadMedidaRequest,
    _UnidadMedidaResponse,
} from 'models/administracion/catalogos/unidadMedida';

export const unidadMedidaRequest = catalogRequestFactoryApiCall<
    _UnidadMedidaRequest,
    _UnidadMedidaResponse
>({
    baseUrl: 'api/UnidadMedida',
    comboUrl: () => `api/UnidadMedida/Combo`,
    searchUrl: () => `api/UnidadMedida/Search`,
});
