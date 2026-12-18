import { catalogRequestFactoryApiCall } from '../baseCatalog/catalogRequestFactoryApiCall';

export const tipoFragmentacionRequest = catalogRequestFactoryApiCall<any, any>({
    baseUrl: 'api/TipoFragmentacion',
    comboUrl: () => 'api/TipoFragmentacion/Combo',
    searchUrl: () => 'api/TipoFragmentacion/Search',
});
