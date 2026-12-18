import type {
    _ConfiguracionTokenRequest,
    _ConfiguracionTokenResponse,
} from 'models/general/configuracionToken';
import { catalogRequestFactoryApiCall } from 'store/sagas/administracion/catalogos/baseCatalog/catalogRequestFactoryApiCall';

export const configuracionTokenRequest = catalogRequestFactoryApiCall<
    _ConfiguracionTokenRequest,
    _ConfiguracionTokenResponse
>({
    baseUrl: 'api/TokenConfig',
    searchUrl: () => 'api/TokenConfig/Search',
});
