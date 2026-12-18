import type {
    _IrradiacionRequest,
    _IrradiacionResponse,
} from 'models/administracion/catalogos/irradiaciones';
import { catalogRequestFactoryApiCall } from '../baseCatalog/catalogRequestFactoryApiCall';

export const irradiacionRequest = catalogRequestFactoryApiCall<
    _IrradiacionRequest,
    _IrradiacionResponse,
    _IrradiacionResponse,
    _ItemCatalog
>({
    baseUrl: 'api/Irradiacion',
    comboUrl: () => 'api/Irradiacion/Combo',
    searchUrl: () => 'api/Irradiacion/Search',
});
