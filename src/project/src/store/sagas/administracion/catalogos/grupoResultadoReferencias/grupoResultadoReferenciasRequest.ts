import type { _OrderColumnsRequest } from 'models/administracion/catalogos/baseCatalog';
import type { _SchemaGrupoResultadoReferencias } from 'pages/administracion/catalogos/grupoResultadoReferencia/schemaGrupoResultadoReferencias';
import { catalogRequestFactoryApiCall } from '../baseCatalog/catalogRequestFactoryApiCall';
import type {
    _GrupoResultadoReferenciaRequest,
    _GrupoResultadoReferenciaResponse,
} from 'models/administracion/catalogos/grupoResultadoReferencias';

export const grupoResultadoReferenciasRequest = catalogRequestFactoryApiCall<
    _GrupoResultadoReferenciaRequest,
    _GrupoResultadoReferenciaResponse
>({
    baseUrl: 'api/GrupoResultadoReferencias',
    comboUrl: () => `api/GrupoResultadoReferencias/Combo`,
    searchUrl: () => `api/GrupoResultadoReferencias/Search`,
});
