import type { _SchemaOcupacion } from 'pages/administracion/catalogos/ocupaciones/schemaOcupacion';
import { catalogRequestFactoryApiCall } from '../baseCatalog/catalogRequestFactoryApiCall';
import type {
    _OcupacionRequest,
    _OcupacionResponse,
} from 'models/administracion/catalogos/ocupaciones';

export const ocupacionesRequest = catalogRequestFactoryApiCall<
    _OcupacionRequest,
    _OcupacionResponse
>({
    baseUrl: 'api/Ocupacion',
    comboUrl: () => `api/Ocupacion/Combo`,
    searchUrl: () => `api/Ocupacion/Search`,
});
