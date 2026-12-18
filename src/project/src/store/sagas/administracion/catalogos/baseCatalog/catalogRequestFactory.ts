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
}

interface CatalogConfig {
    baseUrl: string;
    comboUrl?: (id?: number) => string;
    searchUrl?: (id?: number) => string;
}

export const catalogRequestFactory = <T>(config: CatalogConfig) => {
    const base = {
        search: async (params: SearchParams): Promise<_ResponseApi<_ResponseApiData<T>>> => {
            const queryParams = new URLSearchParams();
            queryParams.append('page', params.page.toString());
            queryParams.append('pageSize', params.pageSize.toString());
            if (params.busqueda) queryParams.append('Busqueda', params.busqueda);
            const target = `${config.searchUrl?.(params.parentId)}?${queryParams.toString()}`;

            return requestApi({
                method: 'GET',
                target,
                isLoading: true,
                textLoading: 'Obteniendo datos, espere un momento',
            });
        },

        getById: async (id: number): Promise<_ResponseApi<T>> =>
            requestApi({
                method: 'GET',
                target: `${config.baseUrl}/${id}`,
            }),

        combo: async (parentId?: number): Promise<_ResponseApi<T[]>> => {
            if (!config.comboUrl) throw new Error('comboUrl no está configurado');
            return requestApi({
                method: 'GET',
                target: `${config.comboUrl(parentId)}`,
            });
        },

        add: async (data: T): Promise<_ResponseApi<T>> =>
            requestApi({
                method: 'POST',
                target: config.baseUrl,
                data: data!,
            }),

        update: async (data: _UpdateRequestCatalog<T>): Promise<_ResponseApi<T>> =>
            requestApi({
                method: 'PUT',
                target: `${config.baseUrl}/${data.catalogItemId}`,
                data,
            }),

        delete: async (id: number): Promise<_ResponseApi<T>> =>
            requestApi({
                method: 'DELETE',
                target: `${config.baseUrl}/${id}`,
            }),

        getPreferences: async (id: number): Promise<_ResponseApi<_OrderColumnsResponse[]>> =>
            requestApi({
                method: 'GET',
                target: `api/VistaColumnaByUsuario/Vista/${id}/Preferences`,
            }),

        updatePreferences: async (data: _OrderColumnsRequest[]) =>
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
