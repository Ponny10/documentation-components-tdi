import type { _SchemaMotivoRechazo } from 'pages/administracion/catalogos/motivoRechazo/schemaMotivoRechazo';
import { catalogRequestFactoryApiCall } from '../baseCatalog/catalogRequestFactoryApiCall';
import type {
    _MotivoRechazoRequest,
    _MotivoRechazoResponse,
} from 'models/administracion/catalogos/motivoRechazo';

export const motivoRechazoRequest = catalogRequestFactoryApiCall<
    _MotivoRechazoRequest,
    _MotivoRechazoResponse
>({
    baseUrl: 'api/MotivoRechazo',
    comboUrl: () => 'api/MotivoRechazo/Combo',
    searchUrl: () => 'api/MotivoRechazo/Search',
});
