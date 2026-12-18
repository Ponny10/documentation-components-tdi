import { requestApi } from 'src/utils/requestAPI';
import { catalogRequestFactory } from 'store/sagas/administracion/catalogos/baseCatalog/catalogRequestFactory';

export const bitacoraRequest = {
    getBitacora: async (paramsBitacora: Record<string, any>) => {
        const queryParams = new URLSearchParams();

        Object.entries(paramsBitacora).forEach(([key, value]) => {
            if (value !== undefined && value !== null && value !== '') {
                queryParams.append(key, String(value));
            }
        });

        const query = `api/Bitacora/AdvancedSearch/?${queryParams.toString()}`;

        return requestApi({
            method: 'GET',
            target: query,
        });
    },
    getBitacoraDetalle: async (id: number) =>
        requestApi({ method: 'GET', target: `api/Bitacora/Details/${id}` }),
};

export const genericRequest = catalogRequestFactory<any>({
    baseUrl: 'api/Bitacora',
});
