import { catalogRequestFactoryApiCall } from '../baseCatalog/catalogRequestFactoryApiCall';
import { requestApi } from 'src/utils/requestAPI';
import type {
    _RackCompleteResponse,
    _RackDataRequest,
    _RackPosicionCreateRequest,
    _RackRequest,
    _RackResponse,
} from 'models/administracion/catalogos/racks';

export const rackRequest = catalogRequestFactoryApiCall<_RackDataRequest, _RackResponse>({
    baseUrl: 'api/Racks',
    searchUrl: () => 'api/Racks/Search',
});

export const racksRequest = {
    addComplete: async (data: _RackRequest): Promise<_ResponseApi<_RackCompleteResponse>> =>
        requestApi({
            method: 'POST',
            target: 'api/RacksComplete',
            data: {
                ...data,
                posiciones: data.posiciones.map((posicion) => ({
                    clave: posicion
                }))
            }
        }),
    byId: async (id: number): Promise<_ResponseApi<_RackCompleteResponse>> =>
        requestApi({ method: 'GET', target: `api/RacksComplete/${id}` }),
    createPositions: async (
        data: _RackPosicionCreateRequest[],
    ): Promise<_ResponseApi<_RackCompleteResponse['posiciones']>> =>
        requestApi({ method: 'POST', target: 'api/Posiciones/Create/Batch', data }),
    deletePositions: async (
        ids: number[],
    ): Promise<_ResponseApi<_RackCompleteResponse['posiciones']>> =>
        requestApi({ method: 'POST', target: 'api/Posiciones/Delete/Batch', data: ids }),
};
