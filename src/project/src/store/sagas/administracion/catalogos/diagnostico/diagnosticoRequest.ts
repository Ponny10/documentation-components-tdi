import { catalogRequestFactoryApiCall } from '../baseCatalog/catalogRequestFactoryApiCall';
import type {
    _DiagnosticoComboResponse,
    _DiagnosticoComboSearch,
    _DiagnosticoRequest,
    _DiagnosticoResponse,
} from 'models/administracion/catalogos/diagnostico';
import { requestApi } from 'utils/requestAPI';

export const diagnosticoRequest = catalogRequestFactoryApiCall<
    _DiagnosticoRequest,
    _DiagnosticoResponse
>({
    baseUrl: 'api/Diagnostico',
    comboUrl: () => `api/Diagnostico/Combo`,
    searchUrl: () => `api/Diagnostico/Search`,
}).extend(() => ({
    searchCombo: (
        params: _DiagnosticoComboSearch,
    ): Promise<_ResponseApi<_DiagnosticoComboResponse>> => {
        const query = new URLSearchParams({
            page: params.page.toString(),
            pageSize: params.pageSize.toString(),
        });
        if (params.busqueda.trim()) query.set('Busqueda', params.busqueda.trim());

        return requestApi({
            method: 'GET',
            target: `api/Diagnostico/Combo/Search?${query.toString()}`,
        });
    },
}));
