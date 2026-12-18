import type { _SchemaEscolaridades } from 'pages/administracion/catalogos/escolaridades/schemaEscolaridades';
import { catalogRequestFactoryApiCall } from '../baseCatalog/catalogRequestFactoryApiCall';
import type {
    _EscolaridadRequest,
    _EscolaridadResponse,
} from 'models/administracion/catalogos/escolaridades';

export const escolaridadesRequest = catalogRequestFactoryApiCall<
    _EscolaridadRequest,
    _EscolaridadResponse
>({
    baseUrl: 'api/Escolaridad',
    comboUrl: () => `api/Escolaridad/Combo`,
    searchUrl: () => `api/Escolaridad/Search`,
});
