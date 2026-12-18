import type { _SchemaTipoMovimiento } from 'pages/administracion/catalogos/tipoMovimiento/schemaTipoMovimiento';
import { catalogRequestFactoryApiCall } from '../baseCatalog/catalogRequestFactoryApiCall';
import type {
    _TipoMovimientoRequest,
    _TipoMovimientoResponse,
} from 'models/administracion/catalogos/tipoMovimiento';

export const tipoMovimientoRequest = catalogRequestFactoryApiCall<
    _TipoMovimientoRequest,
    _TipoMovimientoResponse
>({
    baseUrl: 'api/TipoMovimiento',
    comboUrl: () => 'api/TipoMovimiento/Combo',
    searchUrl: () => 'api/TipoMovimiento/Search',
});
