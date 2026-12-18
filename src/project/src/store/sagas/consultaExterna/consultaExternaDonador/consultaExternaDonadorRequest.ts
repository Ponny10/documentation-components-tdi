import { requestApi } from 'src/utils/requestAPI';
import type {
    _ConsultaExternaDonadorResponse,
    _ConsultaExternaDonadorSearchRequest,
} from 'models/consultaExterna/consultaExternaDonador';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';

export const consultaExternaDonadorRequest = {
    search: async (
        params: _ConsultaExternaDonadorSearchRequest,
    ): Promise<_ResponseApi<_ResponseApiData<_ConsultaExternaDonadorResponse>>> => {
        const queryParams = new URLSearchParams({
            ExternalUnidadMedicaId: params.externalUnidadMedicaId.toString(),
            page: params.page.toString(),
            pageSize: params.pageSize.toString(),
        });
        if (params.busqueda) queryParams.append('Busqueda', params.busqueda);

        return requestApi({
            isLoading: true,
            method: 'GET',
            target: `api/Donador/Search?${queryParams.toString()}`,
            textLoading: 'Obteniendo donadores, espere un momento',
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
