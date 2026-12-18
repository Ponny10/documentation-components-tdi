import type { _SchemaGrupoSanguineo } from 'pages/administracion/catalogos/grupoSanguineo/schemaGrupoSanguineo';
import { catalogRequestFactoryApiCall } from '../baseCatalog/catalogRequestFactoryApiCall';
import type {
    _GrupoSanguineoRequest,
    _GrupoSanguineoResponse,
} from 'models/administracion/catalogos/grupoSanguineo';

export const grupoSanguineoRequest = catalogRequestFactoryApiCall<
    _GrupoSanguineoRequest,
    _GrupoSanguineoResponse
>({
    baseUrl: 'api/GrupoSanguineo',
    comboUrl: () => `api/GrupoSanguineo/Combo`,
    searchUrl: () => `api/GrupoSanguineo/Search`,
});
