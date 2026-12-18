import type {
    _CajonRequest,
    _CajonResponse,
    _CajonSearchResponse,
} from 'models/administracion/catalogos/cajones';
import { catalogRequestFactoryApiCall } from '../baseCatalog/catalogRequestFactoryApiCall';

export const cajonRequest = catalogRequestFactoryApiCall<
    _CajonRequest,
    _CajonResponse,
    _CajonSearchResponse,
    _ItemCatalog
>({
    baseUrl: 'api/TanquesCajones',
    comboUrl: () => 'api/TanquesCajones/Combo',
    searchUrl: () => 'api/TanquesCajones/Search',
});
