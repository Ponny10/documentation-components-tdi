import { catalogRequestFactoryApiCall } from '../baseCatalog/catalogRequestFactoryApiCall';

export const devolucionMotivosRequest = catalogRequestFactoryApiCall<any, any>({
    baseUrl: 'api/DevolucionesMotivos',
    comboUrl: () => 'api/DevolucionesMotivos/Combo',
    searchUrl: () => 'api/DevolucionesMotivos/Search',
});
