import type { _SchemaIndicacion } from 'pages/administracion/catalogos/indicacion/schemaIndicacion';
import { catalogRequestFactoryApiCall } from '../baseCatalog/catalogRequestFactoryApiCall';
import type {
    _IndicacionRequest,
    _IndicacionResponse,
} from 'models/administracion/catalogos/indicaciones';

export const indicacionRequest = catalogRequestFactoryApiCall<
    _IndicacionRequest,
    _IndicacionResponse
>({
    baseUrl: 'api/Indicacion',
    comboUrl: () => `api/Indicacion/Combo`,
    searchUrl: () => `api/Indicacion/Search`,
});
