import { requestApi } from 'src/utils/requestAPI';
import type {
    _ConsultaExternaBolsaResponse,
    _ConsultaExternaBolsaSearchRequest,
} from 'models/consultaExterna/consultaExternaBolsa';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';

export const consultaExternaBolsaRequest = {
    search: async (
        params: _ConsultaExternaBolsaSearchRequest,
    ): Promise<_ResponseApi<_ResponseApiData<_ConsultaExternaBolsaResponse>>> => {
        const queryParams = new URLSearchParams({
            ExternalUnidadMedicaId: params.externalUnidadMedicaId.toString(),
            page: params.page.toString(),
            pageSize: params.pageSize.toString(),
        });
        if (params.busqueda.trim()) queryParams.append('Busqueda', params.busqueda.trim());

        return requestApi({
            isLoading: true,
            method: 'GET',
            target: `api/Bolsa/Search?${queryParams.toString()}`,
            textLoading: 'Obteniendo bolsas, espere un momento',
        });
    },
    getPreferences: async (id: number): Promise<_ResponseApi<_OrderColumnsResponse[]>> =>
        requestApi({
            isLoading: true,
            method: 'GET',
            target: `api/VistaColumnaByUsuario/Vista/${id}/Preferences`,
        }),
    updatePreferences: async (
        data: _OrderColumnsRequest[],
    ): Promise<_ResponseApi<_OrderColumnsResponse[]>> =>
        requestApi({
            data,
            method: 'POST',
            target: `api/VistaColumnaByUsuario/Vista/${data[0].vistaId}/Preferences`,
        }),
};
