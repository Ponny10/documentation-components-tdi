import { catalogRequestFactoryApiCall } from '../baseCatalog/catalogRequestFactoryApiCall';
import { requestApi } from 'src/utils/requestAPI';
import type { _MascaraDetalleRequest, _MascaraRequest, _MascaraResponse } from 'models/administracion/catalogos/mascara';

export const mascaraRequest = catalogRequestFactoryApiCall<_MascaraRequest, _MascaraResponse>({
    baseUrl: 'api/Mascaras',
    searchUrl: () => 'api/Mascaras/Search',
}).extend(() => ({
    updateDetalles: async (id: number, data: _MascaraDetalleRequest[]): Promise<_ResponseApi> =>
        requestApi({
            method: 'PUT',
            target: `api/Mascaras/${id}/Detalles`,
            data,
        }),
}));
