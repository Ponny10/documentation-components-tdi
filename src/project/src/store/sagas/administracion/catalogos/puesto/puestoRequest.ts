import type { _SchemaPuesto } from 'pages/administracion/catalogos/puesto/schemaPuesto';
import { catalogRequestFactoryApiCall } from '../baseCatalog/catalogRequestFactoryApiCall';
import type { _PuestoRequest, _PuestoResponse } from 'models/administracion/catalogos/puesto';

export const puestoRequest = catalogRequestFactoryApiCall<_PuestoRequest, _PuestoResponse>({
    baseUrl: 'api/Puesto',
    comboUrl: () => `api/Puesto/Combo`,
    searchUrl: () => `api/Puesto/Search`,
});
