import type { _SchemaTipoTransporte } from 'pages/administracion/catalogos/tipoTransporte/schemaTipoTransporte';
import { catalogRequestFactoryApiCall } from '../baseCatalog/catalogRequestFactoryApiCall';
import type {
    _TipoTransporteRequest,
    _TipoTransporteResponse,
} from 'models/administracion/catalogos/tipoTransporte';

export const tipoTransporteRequest = catalogRequestFactoryApiCall<
    _TipoTransporteRequest,
    _TipoTransporteResponse
>({
    baseUrl: 'api/TipoTransporte',
    comboUrl: () => `api/TipoTransporte/Combo`,
    searchUrl: () => `api/TipoTransporte/Search`,
});
