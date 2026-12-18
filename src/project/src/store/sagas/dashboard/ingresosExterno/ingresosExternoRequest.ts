import type {
    _IngresoExterno,
    _IngresosExternoRequest,
    _IngresosExternoResponse,
} from 'models/dashboard/ingresosExterno';
import { requestApi } from 'utils/requestAPI';

export const ingresosExternoRequest = {
    search: async (
        params: _IngresosExternoRequest,
    ): Promise<_ResponseApi<_IngresosExternoResponse>> => {
        const queryParams = new URLSearchParams();

        queryParams.append('page', String(params.page));
        queryParams.append('pageSize', String(params.pageSize));

        if (params.busqueda?.trim()) {
            queryParams.append('Busqueda', params.busqueda.trim());
        }

        return requestApi<_IngresosExternoResponse>({
            method: 'GET',
            target: `api/IngresoExterno/Search?${queryParams.toString()}`,
        });
    },
    getById: async (id: number): Promise<_ResponseApi<_IngresoExterno>> =>
        requestApi<_IngresoExterno>({
            method: 'GET',
            target: `api/IngresoExterno/${id}`,
        }),
};
