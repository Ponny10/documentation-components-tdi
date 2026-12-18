import type { _OrderColumnsRequest } from 'models/administracion/catalogos/baseCatalog';
import type { _SchemaConvenio } from 'pages/administracion/catalogos/convenio/schemaConvenio';
import { catalogRequestFactoryApiCall } from '../baseCatalog/catalogRequestFactoryApiCall';
import type { _ConvenioRequest, _ConvenioResponse } from 'models/administracion/catalogos/convenio';

export const convenioRequest = catalogRequestFactoryApiCall<_ConvenioRequest, _ConvenioResponse>({
    baseUrl: 'api/Convenio',
    comboUrl: () => `api/Convenio/Combo`,
    searchUrl: () => `api/Convenio/Search`,
});
