import type {
    _FallaEquipoLIS,
    _FallaEquipoLISRequest,
    _FallaEquipoLISUpdateRequest,
    _TransicionFallaEquipoLIS,
} from 'models/administracion/catalogos/fallaEquipoLIS';
import { requestApi } from 'utils/requestAPI';
import { catalogRequestFactoryApiCall } from '../baseCatalog/catalogRequestFactoryApiCall';

const baseUrl = 'api/FallaEquipoLIS';

export const fallaEquipoLISRequest = catalogRequestFactoryApiCall<
    _FallaEquipoLISRequest,
    _FallaEquipoLIS
>({ baseUrl, searchUrl: () => `${baseUrl}/Search` }).extend(() => ({
    editar: (id: number, data: _FallaEquipoLISUpdateRequest) =>
        requestApi<_FallaEquipoLIS>({ method: 'PUT', target: `${baseUrl}/${id}`, data }),
    cambiarEstatus: (id: number, transicion: _TransicionFallaEquipoLIS) =>
        requestApi<_FallaEquipoLIS>({ method: 'PATCH', target: `${baseUrl}/${id}/${transicion}` }),
    enviarCorreo: (id: number) =>
        requestApi<null>({
            method: 'POST',
            target: `${baseUrl}/${id}/EnviarCorreo`,
            responseType: 'none',
        }),
}));
