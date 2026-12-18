import type { _SchemaConfiguracion } from 'pages/administracion/catalogos/configuracion/schemaConfiguracion';
import { catalogRequestFactoryApiCall } from '../baseCatalog/catalogRequestFactoryApiCall';
import type {
    _ConfiguracionRequest,
    _ConfiguracionResponse,
} from 'models/administracion/catalogos/configuracion';

export const configuracionRequest = catalogRequestFactoryApiCall<
    _ConfiguracionRequest,
    _ConfiguracionResponse
>({
    baseUrl: 'api/Configuracion',
    comboUrl: () => `api/Configuracion/Combo`,
    searchUrl: () => `api/Configuracion/Search`,
});
