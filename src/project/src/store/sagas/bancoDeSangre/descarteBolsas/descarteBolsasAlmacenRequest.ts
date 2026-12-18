import type {
    _AlmacenBolsaSearchParams,
    _AlmacenBolsaSearchResponse,
} from 'models/bancoDeSangre/almacenBolsas';
import { requestApi } from 'utils/requestAPI';

const buildSearchQuery = (params: _AlmacenBolsaSearchParams) => {
    const query = new URLSearchParams({
        almacen: 'true',
        page: String(params.page),
        pageSize: String(params.pageSize),
    });

    Object.entries(params).forEach(([key, value]) => {
        if (['almacen', 'page', 'pageSize'].includes(key) || value === undefined) return;
        if (Array.isArray(value)) {
            value.forEach((item) => query.append('componenteFk', String(item)));
            return;
        }
        if (value !== null && value !== '') query.set(key, String(value));
    });

    return query.toString();
};

export const descarteBolsasAlmacenRequest = {
    search: (
        params: _AlmacenBolsaSearchParams,
    ): Promise<_ResponseApi<_AlmacenBolsaSearchResponse>> =>
        requestApi({
            method: 'GET',
            target: `api/Bolsa/Almacen/Search?${buildSearchQuery(params)}`,
        }),
    getMotivosRechazo: (): Promise<_ResponseApi<_ItemCatalog[]>> =>
        requestApi({
            method: 'GET',
            target: 'api/MotivoSalida/Combo',
        }),
};
