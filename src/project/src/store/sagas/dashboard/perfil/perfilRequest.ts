import type { _OrderColumnsRequest } from 'models/administracion/catalogos/baseCatalog';
import type { _PerfilRequest, _PerfilResponse } from 'models/general/perfil';
import { catalogRequestFactoryApiCall } from 'store/sagas/administracion/catalogos/baseCatalog/catalogRequestFactoryApiCall';

export const perfilRequest = catalogRequestFactoryApiCall<_PerfilRequest, _PerfilResponse>({
    baseUrl: 'api/Perfil',
    comboUrl: () => `api/Perfil/Combo`,
    searchUrl: () => `api/Perfil/Search`,
});
