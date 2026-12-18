import { catalogRequestFactoryApiCall } from '../baseCatalog/catalogRequestFactoryApiCall';
import { requestApi } from 'src/utils/requestAPI';
import type {
    _TanqueCompleteResponse,
    _TanqueRequest,
    _TanqueResponse,
} from 'models/administracion/catalogos/tanques';

export const tanqueRequest = catalogRequestFactoryApiCall<
    _TanqueRequest,
    _TanqueCompleteResponse,
    _TanqueResponse,
    _ItemCatalog
>({
    baseUrl: 'api/Tanque',
    comboUrl: () => 'api/Tanque/Combo',
    searchUrl: () => 'api/Tanque/Search',
});

export const tanquesRequest = {
    byId: async (id: number): Promise<_ResponseApi<_TanqueCompleteResponse>> => requestApi({
        method: 'GET',
        target: `api/TanqueComplete/${id}`,
        textLoading: 'Obteniendo información, espere un momento...',
    }),
    addTanque: async (data: _TanqueRequest): Promise<_ResponseApi<_TanqueCompleteResponse>> => requestApi({
        method: 'POST',
        target: 'api/TanqueComplete',
        data: {
            tanque: {
                clave: data.clave,
                descripcion: data.descripcion,
                activo: data.activo,
            },
            tanquesCajones: data.cajones.map((cajon) => ({
                clave: cajon,
            })),
        }
    })
}