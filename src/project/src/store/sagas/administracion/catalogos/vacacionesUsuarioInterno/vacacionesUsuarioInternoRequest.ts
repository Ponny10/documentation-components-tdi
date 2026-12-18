import type {
    _VacacionesUsuarioInternoRequest,
    _VacacionesUsuarioInternoResponse,
} from 'models/administracion/catalogos/vacacionesUsuarioInterno';
import type { _OrderColumnsRequest } from 'models/administracion/catalogos/baseCatalog';
import { catalogRequestFactoryApiCall } from '../baseCatalog/catalogRequestFactoryApiCall';

export const vacacionesUsuarioInternoRequest = catalogRequestFactoryApiCall<
    _VacacionesUsuarioInternoRequest,
    _VacacionesUsuarioInternoResponse
>({
    baseUrl: 'api/VacacionesUsuarioInterno',
    comboUrl: () => `api/VacacionesUsuarioInterno/Combo`,
    searchUrl: () => `api/VacacionesUsuarioInterno/Search`,
});
