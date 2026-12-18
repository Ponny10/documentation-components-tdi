import { catalogRequestFactoryApiCall } from 'store/sagas/administracion/catalogos/baseCatalog/catalogRequestFactoryApiCall';
import type { _PerfilRequest, _PerfilResponse } from 'models/seguridad/perfiles';

export const perfilesRequest = catalogRequestFactoryApiCall<_PerfilRequest, _PerfilResponse>({
    baseUrl: 'api/Perfil',
    comboUrl: () => 'api/Perfil/Combo',
    searchUrl: () => 'api/Perfil/Search',
});
