import type { _SchemaTipoDonacion } from 'pages/administracion/catalogos/tipoDonaciones/schemaTipoDonacion';
import { catalogRequestFactoryApiCall } from '../baseCatalog/catalogRequestFactoryApiCall';
import type {
    _TipoDonacionRequest,
    _TipoDonacionResponse,
} from 'models/administracion/catalogos/tiposDonacion';

export const tipoDonacionesRequest = catalogRequestFactoryApiCall<
    _TipoDonacionRequest,
    _TipoDonacionResponse
>({
    baseUrl: 'api/TipoDonacion',
    comboUrl: () => `api/TipoDonacion/Combo`,
    searchUrl: () => `api/TipoDonacion/Search`,
});
