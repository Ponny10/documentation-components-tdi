import type {
    _DevolucionComponente,
    _DevolucionComponenteRequest,
    _DevolucionComponenteResponse,
    _DevolucionComponentesCreateFragmentacionesRequest,
    _DevolucionComponentesDevolucionesResponse,
} from 'models/bancoDeSangre/devolucionComponentes';
import { requestApi } from 'src/utils/requestAPI';
import { catalogRequestFactoryApiCall } from 'store/sagas/administracion/catalogos/baseCatalog/catalogRequestFactoryApiCall';
import { requestLocalApi } from 'utils/requestLocalAPI';

export const devolucionComponentesRequest = catalogRequestFactoryApiCall<
    _DevolucionComponenteRequest,
    _DevolucionComponenteResponse
>({
    baseUrl: 'api/DevolucionComponentes',
    comboUrl: () => 'api/DevolucionComponentes/Combo',
    searchUrl: () => 'api/DevolucionComponentes/Search',
}).extend(() => ({
    printComprobante: async (devolucionId: number): Promise<_ResponseApi<null>> =>
        requestLocalApi({
            data: { DevolucionId: devolucionId },
            method: 'POST',
            target: 'imprimir/devoluciones/formatodevolucionunidades',
            textLoading: 'Imprimiendo comprobante.',
        }),
    viewComprobante: async (devolucionId: number): Promise<_ResponseApi<{ url: string }>> =>
        requestLocalApi({
            data: { DevolucionId: devolucionId },
            method: 'POST',
            target: 'imprimir/devoluciones/ver/formatodevolucionunidades',
            textLoading: 'Obteniendo comprobante.',
        }),
    createFragmentaciones: async (
        data: _DevolucionComponentesCreateFragmentacionesRequest,
    ): Promise<_ResponseApi<_DevolucionComponente>> =>
        requestApi({
            method: 'POST',
            target: 'api/DevolucionComponentes/Create/Fragmentaciones',
            textLoading: 'Devolviendo fragmentaciones.',
            data,
        }),
    getDevolucionesById: async (
        devolucionId: number,
    ): Promise<_ResponseApi<_DevolucionComponentesDevolucionesResponse>> =>
        requestApi({
            method: 'GET',
            target: `api/DevolucionComponentes/Devoluciones/${devolucionId}`,
            textLoading: 'Obteniendo devoluciones.',
        }),
}));
