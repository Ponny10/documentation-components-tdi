import { catalogRequestFactory } from '../baseCatalog/catalogRequestFactory';
import type { _OrderColumnsRequest } from 'models/administracion/catalogos/baseCatalog';
import type { _SchemaConector } from 'pages/administracion/catalogos/conector/schemaConector';

export const conectorRequest = catalogRequestFactory<_SchemaConector>({
    baseUrl: 'api/Conector',
    comboUrl: (_id?: number) => `api/Conector/Combo/`,
    searchUrl: (_id?: number) => `api/Conector/Search/`,
});
