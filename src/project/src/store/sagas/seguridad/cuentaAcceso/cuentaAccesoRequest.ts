import type { _CuentaAccesoRequest, _CuentaAccesoResponse } from 'models/seguridad/cuentaAcceso';
import { catalogRequestFactoryApiCall } from 'store/sagas/administracion/catalogos/baseCatalog/catalogRequestFactoryApiCall';

export const cuentaAccesoRequest = catalogRequestFactoryApiCall<
    _CuentaAccesoRequest,
    _CuentaAccesoResponse
>({
    baseUrl: 'api/CuentaAcceso',
    searchUrl: () => 'api/CuentaAcceso/Search',
});
