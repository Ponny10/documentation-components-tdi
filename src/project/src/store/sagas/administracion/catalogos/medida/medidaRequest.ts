import type { _SchemaMedida } from 'pages/administracion/catalogos/medida/schemaMedida';
import { catalogRequestFactoryApiCall } from '../baseCatalog/catalogRequestFactoryApiCall';
import type { _MedidaRequest, _MedidaResponse } from 'models/administracion/catalogos/medida';

export const medidaRequest = catalogRequestFactoryApiCall<_MedidaRequest, _MedidaResponse>({
    baseUrl: 'api/Medida',
    comboUrl: () => `api/Medida/Combo`,
    searchUrl: () => `api/Medida/Search`,
});
