import type { _OrderColumnsRequest } from 'models/administracion/catalogos/baseCatalog';
import type { _PaisRequest, _PaisResponse } from 'models/administracion/catalogos/pais';
import type { _SchemaPais } from 'pages/administracion/catalogos/pais/schemaPais';
import { catalogRequestFactoryApiCall } from '../baseCatalog/catalogRequestFactoryApiCall';

export const paisRequest = catalogRequestFactoryApiCall<_PaisRequest, _PaisResponse>({
    baseUrl: 'api/Pais',
    comboUrl: () => 'api/Pais/Combo',
    searchUrl: () => 'api/Pais/Search',
});
