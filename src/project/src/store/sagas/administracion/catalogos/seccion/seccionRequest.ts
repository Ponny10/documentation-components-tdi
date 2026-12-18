import type { _SchemaSeccion } from 'pages/administracion/catalogos/seccion/schemaSeccion';
import { catalogRequestFactoryApiCall } from '../baseCatalog/catalogRequestFactoryApiCall';
import type { _SeccionRequest, _SeccionResponse } from 'models/administracion/catalogos/seccion';

export const seccionRequest = catalogRequestFactoryApiCall<_SeccionRequest, _SeccionResponse>({
    baseUrl: 'api/Seccion',
    comboUrl: () => `api/Seccion/Combo`,
    searchUrl: () => `api/Seccion/Search`,
});
