import { requestApi } from 'src/utils/requestAPI';
import type {
    _ConsultaExternaIngresoResponse,
    _ConsultaExternaIngresoSearchRequest,
} from 'models/consultaExterna/consultaExternaIngreso';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';

export const consultaExternaIngresoRequest = {
    search: async (
        params: _ConsultaExternaIngresoSearchRequest,
    ): Promise<_ResponseApi<_ResponseApiData<_ConsultaExternaIngresoResponse>>> => {
        const queryParams = new URLSearchParams({
            ExternalUnidadMedicaId: params.externalUnidadMedicaId
                ? params.externalUnidadMedicaId.toString()
                : '',
            fechainicio: params.fechainicio,
            page: params.page.toString(),
            pageSize: params.pageSize.toString(),
        });
        if (params.busqueda.trim()) queryParams.append('Busqueda', params.busqueda.trim());
        if (params.fechafin) queryParams.append('fechafin', params.fechafin);

        return requestApi({
            isLoading: true,
            method: 'GET',
            target: `api/IngresoDashboard/Search?${queryParams.toString()}`,
            textLoading: 'Obteniendo ingresos, espere un momento',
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
