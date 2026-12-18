import type { _SchemaProcedencia } from 'pages/administracion/catalogos/procedencia/schemaProcedencia';
import { catalogRequestFactoryApiCall } from '../baseCatalog/catalogRequestFactoryApiCall';
import type {
    _ProcedenciaRequest,
    _ProcedenciaResponse,
} from 'models/administracion/catalogos/procedencia';

export const procedenciaRequest = catalogRequestFactoryApiCall<
    _ProcedenciaRequest,
    _ProcedenciaResponse
>({
    baseUrl: 'api/Procedencia',
    comboUrl: () => `api/Procedencia/Combo`,
    searchUrl: () => `api/Procedencia/Search`,
});
