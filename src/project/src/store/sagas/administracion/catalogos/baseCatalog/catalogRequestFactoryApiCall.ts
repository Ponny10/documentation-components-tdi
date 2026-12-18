import { requestApi } from 'src/utils/requestAPI';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';

interface SearchParams {
    busqueda?: string;
    page: number;
    pageSize: number;
    parentId?: number;
    activo?: boolean;
}

interface CatalogConfig {
    baseUrl: string;
    comboUrl?: (id?: number) => string;
    searchUrl?: (id?: number) => string;
}

export const catalogRequestFactoryApiCall = <
    TRequest,
    TResponse,
    TSearchResponse = TResponse,
    TComboResponse = TResponse,
>(
    config: CatalogConfig,
) => {
    const base = {
        search: async (
            params: SearchParams,
        ): Promise<_ResponseApi<_ResponseApiData<TSearchResponse>>> => {
            const queryParams = new URLSearchParams();
            queryParams.append('page', params.page.toString());
            queryParams.append('pageSize', params.pageSize.toString());
            if (params.busqueda) queryParams.append('Busqueda', params.busqueda);
            if (params.activo !== undefined) queryParams.append('Activo', params.activo.toString());

            const target = `${config.searchUrl?.(params.parentId)}?${queryParams.toString()}`;

            return requestApi({
                method: 'GET',
                target,
                isLoading: true,
                textLoading: 'Obteniendo datos, espere un momento',
            });
        },

        getById: async (id: number): Promise<_ResponseApi<TResponse>> =>
            requestApi({
                method: 'GET',
                target: `${config.baseUrl}/${id}`,
            }),

        combo: async (parentId?: number): Promise<_ResponseApi<TComboResponse[]>> => {
            if (!config.comboUrl) throw new Error('comboUrl no está configurado');
            return requestApi({
                isLoading: false,
                method: 'GET',
                target: `${config.comboUrl(parentId)}`,
            });
        },

        add: async (data: TRequest): Promise<_ResponseApi<TResponse>> =>
            requestApi({
                method: 'POST',
                target: config.baseUrl,
                data: data!,
            }),

        update: async (data: _UpdateRequestCatalog<TRequest>): Promise<_ResponseApi<TResponse>> =>
            requestApi({
                method: 'PUT',
                target: `${config.baseUrl}/${data.catalogItemId}`,
                data: {
                    ...data,
                    catalogItemId: undefined,
                },
            }),

        delete: async (id: number): Promise<_ResponseApi<TResponse>> =>
            requestApi({
                method: 'DELETE',
                target: `${config.baseUrl}/${id}`,
            }),

        getPreferences: async (id: number): Promise<_ResponseApi<_OrderColumnsResponse[]>> =>
            requestApi({
                method: 'GET',
                target: `api/VistaColumnaByUsuario/Vista/${id}/Preferences`,
            }),

        updatePreferences: async (
            data: _OrderColumnsRequest[],
        ): Promise<_ResponseApi<_OrderColumnsResponse[]>> =>
            requestApi({
                method: 'POST',
                target: `api/VistaColumnaByUsuario/Vista/${data[0].vistaId}/Preferences`,
                data,
            }),
    };

    return {
        ...base,
        extend<E extends object>(fn: (config: CatalogConfig) => E) {
            return { ...base, ...fn(config) };
        },
    };
};
