import type { _SchemaEstado } from 'pages/administracion/catalogos/estado/schemaEstado';
import type { _EstadoRequest, _EstadoResponse } from 'models/administracion/catalogos/estado';
import { catalogRequestFactoryApiCall } from '../baseCatalog/catalogRequestFactoryApiCall';

export const estadoRequest = catalogRequestFactoryApiCall<_EstadoRequest, _EstadoResponse>({
    baseUrl: 'api/Estado',
    comboUrl: (id?: number) => `api/Estado/Combo/Pais/${id}`,
    searchUrl: (id?: number) => `api/Estado/Search/Pais/${id}`,
});
