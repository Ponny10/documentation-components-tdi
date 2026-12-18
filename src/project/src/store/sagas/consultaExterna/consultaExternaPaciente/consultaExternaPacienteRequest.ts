import { requestApi } from 'src/utils/requestAPI';
import type {
    _ConsultaExternaPacienteResponse,
    _ConsultaExternaPacienteSearchRequest,
} from 'models/consultaExterna/consultaExternaPaciente';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';

export const consultaExternaPacienteRequest = {
    search: async (
        params: _ConsultaExternaPacienteSearchRequest,
    ): Promise<_ResponseApi<_ResponseApiData<_ConsultaExternaPacienteResponse>>> => {
        const queryParams = new URLSearchParams();
        queryParams.append('page', params.page.toString());
        queryParams.append('pageSize', params.pageSize.toString());
        queryParams.append('externalUnidadMedicaId', params.externalUnidadMedicaId.toString());
        if (params.busqueda) queryParams.append('Busqueda', params.busqueda);

        return requestApi({
            isLoading: true,
            method: 'GET',
            target: `api/Paciente/Search?${queryParams.toString()}`,
            textLoading: 'Obteniendo datos, espere un momento',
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
