import type {
    _SolicitudTransfusion,
    _TransfusionesRequest,
    _TransfusionesResponse,
    _TransfusionesSearchTransfusionesRequest,
} from 'models/dashboard/solicitud';
import { requestApi } from 'src/utils/requestAPI';
import { catalogRequestFactoryApiCall } from 'store/sagas/administracion/catalogos/baseCatalog/catalogRequestFactoryApiCall';

export const transfusionesRequest = catalogRequestFactoryApiCall<
    _TransfusionesRequest,
    _TransfusionesResponse
>({
    baseUrl: 'api/Transfusiones',
    comboUrl: () => `api/Transfusiones/Combo`,
    searchUrl: () => `api/Transfusiones/Search`,
}).extend(() => ({
    searchTransfusiones: async (
        data: _TransfusionesSearchTransfusionesRequest,
    ): Promise<_ResponseApi<_ResponseApiData<_SolicitudTransfusion>>> =>
        requestApi({
            method: 'POST',
            target: 'api/Transfusiones/Search/Transfusiones',
            data,
        }),
}));
