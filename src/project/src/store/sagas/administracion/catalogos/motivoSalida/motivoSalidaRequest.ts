import type { _SchemaMotivoSalida } from 'pages/administracion/catalogos/motivoSalida/schemaMotivoSalida';
import { catalogRequestFactoryApiCall } from '../baseCatalog/catalogRequestFactoryApiCall';
import type {
    _MotivoSalidaRequest,
    _MotivoSalidaResponse,
} from 'models/administracion/catalogos/motivoSalida';

export const motivoSalidaRequest = catalogRequestFactoryApiCall<
    _MotivoSalidaRequest,
    _MotivoSalidaResponse
>({
    baseUrl: 'api/MotivoSalida',
    comboUrl: () => 'api/MotivoSalida/Combo',
    searchUrl: () => 'api/MotivoSalida/Search',
});
