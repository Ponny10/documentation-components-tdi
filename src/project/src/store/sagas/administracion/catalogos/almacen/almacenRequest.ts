import type { _AlmacenRequest, _AlmacenResponse } from 'models/administracion/catalogos/almacen';
import { catalogRequestFactoryApiCall } from '../baseCatalog/catalogRequestFactoryApiCall';

export const almacenRequest = catalogRequestFactoryApiCall<_AlmacenRequest, _AlmacenResponse>({
    baseUrl: 'api/Almacen',
    comboUrl: () => `api/Almacen/Combo`,
    searchUrl: () => `api/Almacen/Search`,
});
