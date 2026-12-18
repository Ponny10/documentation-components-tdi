import type { _SchemaLugarAtencion } from 'pages/administracion/catalogos/lugarAtencion/schemaLugarAtencion';
import { catalogRequestFactoryApiCall } from '../baseCatalog/catalogRequestFactoryApiCall';
import type {
    _LugarAtencionRequest,
    _LugarAtencionResponse,
} from 'models/administracion/catalogos/lugarAtencion';

export const lugaresAtencionRequest = catalogRequestFactoryApiCall<
    _LugarAtencionRequest,
    _LugarAtencionResponse
>({
    baseUrl: 'api/LugaresAtencion',
    comboUrl: () => `api/LugaresAtencion/Combo`,
    searchUrl: () => `api/LugaresAtencion/Search`,
});
