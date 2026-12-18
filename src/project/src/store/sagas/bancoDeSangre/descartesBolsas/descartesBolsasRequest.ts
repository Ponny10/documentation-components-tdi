import { requestLocalApi } from 'utils/requestLocalAPI';
import { requestApi } from 'utils/requestAPI';
import type {
    _DescarteBolsa,
    _GuardarDescarteBolsasRequest,
    _DescarteBolsaSearchResponse,
} from 'models/bancoDeSangre/descartesBolsas';

const getData = (descarteId: number) => ({
    DescarteId: descarteId,
});

export const descartesBolsasRequest = {
    search: async (
        params: _RequestParamsSearch,
    ): Promise<_ResponseApi<_DescarteBolsaSearchResponse>> => {
        const searchParams = new URLSearchParams({
            page: String(params.page),
            pageSize: String(params.pageSize),
        });

        if (params.busqueda) {
            searchParams.append('Busqueda', params.busqueda);
        }

        return requestApi({
            method: 'GET',
            target: `api/DescarteBolsa/Search?${searchParams.toString()}`,
        });
    },
    getById: async (descarteId: number): Promise<_ResponseApi<_DescarteBolsa>> =>
        requestApi({
            method: 'GET',
            target: `api/Descartes/${descarteId}`,
        }),
    printComprobante: async (descarteId: number): Promise<_ResponseApi<null>> =>
        requestLocalApi({
            data: getData(descarteId),
            method: 'POST',
            target: 'imprimir/descarte/bajasangrecomponentes',
            textLoading: 'Imprimiendo comprobante.',
        }),
    viewComprobante: async (descarteId: number): Promise<_ResponseApi<{ url: string }>> =>
        requestLocalApi({
            data: getData(descarteId),
            method: 'POST',
            target: 'imprimir/descarte/ver/bajasangrecomponentes',
            textLoading: 'Obteniendo comprobante.',
        }),
    guardDescarteBolsas: (data: _GuardarDescarteBolsasRequest): Promise<_ResponseApi<unknown>> =>
        requestApi({
            method: 'POST',
            target: 'api/Descartes',
            data,
        }),
};
