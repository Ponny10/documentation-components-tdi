import type {
    _AlmacenBolsaSearchFilters,
    _AlmacenBolsaSearchParams,
    _AlmacenBolsaSearchResponse,
    _AlmacenBolsaSummaryFilters,
    _AlmacenBolsasSummary,
} from 'models/bancoDeSangre/almacenBolsas';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import { requestApi } from 'utils/requestAPI';

const appendFilters = (query: URLSearchParams, filters: _AlmacenBolsaSearchFilters) => {
    Object.entries(filters).forEach(([key, value]) => {
        if (key === 'almacen' || key === 'page' || key === 'pageSize') return;
        if (value === undefined || value === null || value === '') return;
        if (typeof value === 'string' && value.trim() === '') return;
        if (Array.isArray(value)) {
            const parameter = key === 'ComponenteFk' ? 'componenteFk' : key;
            value.forEach((item) => query.append(parameter, String(item)));
            return;
        }
        if (key === 'ComponenteFk') {
            query.append('componenteFk', String(value));
            return;
        }
        query.set(key, String(value));
    });
};

const buildSearchQuery = (params: _AlmacenBolsaSearchParams) => {
    const query = new URLSearchParams({
        almacen: 'true',
        page: String(params.page),
        pageSize: String(params.pageSize),
    });
    appendFilters(query, params);

    return query.toString();
};

const appendSummaryFilter = (
    query: URLSearchParams,
    key: keyof _AlmacenBolsaSummaryFilters,
    value: boolean | number | number[] | string[] | string | undefined,
) => {
    if (value === undefined || value === null) return;
    if (Array.isArray(value)) {
        const parameter = key === 'ComponenteFk' ? 'componentesFk' : key;
        value.forEach((item) => query.append(parameter, String(item)));
        return;
    }
    if (typeof value === 'string' && value.trim() === '') return;
    query.set(key, String(value));
};

const buildSummaryQuery = (filters: _AlmacenBolsaSummaryFilters) => {
    const query = new URLSearchParams();
    appendSummaryFilter(query, 'Almacen', filters.Almacen);
    appendSummaryFilter(query, 'Estatus', filters.Estatus);
    appendSummaryFilter(query, 'Busqueda', filters.Busqueda);
    appendSummaryFilter(query, 'TipoFragmentacionFk', filters.TipoFragmentacionFk);
    appendSummaryFilter(query, 'ComponenteFk', filters.ComponenteFk);
    appendSummaryFilter(query, 'BolsaSegura', filters.BolsaSegura);
    appendSummaryFilter(query, 'IsCaducado', filters.IsCaducado);
    appendSummaryFilter(query, 'BolsaClave', filters.BolsaClave);
    appendSummaryFilter(query, 'Donador', filters.Donador);
    appendSummaryFilter(query, 'GrupoSanguineoFk', filters.GrupoSanguineoFk);
    appendSummaryFilter(query, 'GrupoRhFk', filters.GrupoRhFk);
    return query.toString();
};

const search = (
    params: _AlmacenBolsaSearchParams,
): Promise<_ResponseApi<_AlmacenBolsaSearchResponse>> =>
    requestApi({
        method: 'GET',
        target: 'api/Bolsa/Almacen/Search?' + buildSearchQuery(params),
    });

const summary = (
    filters: _AlmacenBolsaSummaryFilters,
): Promise<_ResponseApi<_AlmacenBolsasSummary>> => {
    const query = buildSummaryQuery(filters);
    return requestApi({
        method: 'GET',
        target: 'api/Bolsa/Almacen/Resumen' + (query ? '?' + query : ''),
    });
};

const searchAndSummary = (
    params: _AlmacenBolsaSearchParams,
    filters: _AlmacenBolsaSummaryFilters,
) => Promise.allSettled([search(params), summary(filters)]);

export const almacenBolsasRequest = {
    search,
    summary,
    searchAndSummary,
    getPreferences: (vistaId: number): Promise<_ResponseApi<_OrderColumnsResponse[]>> =>
        requestApi({
            method: 'GET',
            target: 'api/VistaColumnaByUsuario/Vista/' + vistaId + '/Preferences',
        }),
    updatePreferences: (
        vistaId: number,
        data: _OrderColumnsRequest[],
    ): Promise<_ResponseApi<_OrderColumnsResponse[]>> =>
        requestApi({
            method: 'POST',
            target: 'api/VistaColumnaByUsuario/Vista/' + vistaId + '/Preferences',
            data,
        }),
};
