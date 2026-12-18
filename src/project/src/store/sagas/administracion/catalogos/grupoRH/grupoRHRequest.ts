import type { _SchemaGrupoRH } from 'pages/administracion/catalogos/grupoRH/schemaGrupoRH';
import { catalogRequestFactoryApiCall } from '../baseCatalog/catalogRequestFactoryApiCall';
import type { _GrupoRHRequest, _GrupoRHResponse } from 'models/administracion/catalogos/grupoRH';

export const grupoRHRequest = catalogRequestFactoryApiCall<_GrupoRHRequest, _GrupoRHResponse>({
    baseUrl: 'api/GrupoRh',
    comboUrl: () => `api/GrupoRh/Combo`,
    searchUrl: () => `api/GrupoRh/Search`,
});
