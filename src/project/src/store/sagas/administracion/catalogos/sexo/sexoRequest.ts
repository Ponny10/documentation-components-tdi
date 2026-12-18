import type { _OrderColumnsRequest } from 'models/administracion/catalogos/baseCatalog';
import type { _SchemaSexo } from 'pages/administracion/catalogos/sexo/schemaSexo';
import { catalogRequestFactoryApiCall } from '../baseCatalog/catalogRequestFactoryApiCall';
import type { _SexoRequest, _SexoResponse } from 'models/administracion/catalogos/sexo';

export const sexoRequest = catalogRequestFactoryApiCall<_SexoRequest, _SexoResponse>({
    baseUrl: 'api/Sexo',
    comboUrl: (idSexo?: number) => `api/Sexo/Combo${idSexo ? '/' + idSexo : ''}`,
    searchUrl: () => `api/Sexo/Search`,
});
