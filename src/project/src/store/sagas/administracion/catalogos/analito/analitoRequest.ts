import { requestApi } from 'src/utils/requestAPI';
import type { _SchemaAnalito } from 'pages/administracion/catalogos/analito/schemaAnalito';
import { catalogRequestFactoryApiCall } from '../baseCatalog/catalogRequestFactoryApiCall';
import type { _AnalitoRequest, _AnalitoResponse } from 'models/administracion/catalogos/analito';

export const analitoRequest = catalogRequestFactoryApiCall<_AnalitoRequest, _AnalitoResponse>({
    baseUrl: 'api/Analito',
    comboUrl: () => `api/Analito/Combo`,
    searchUrl: () => `api/Analito/Search`,
}).extend((config) => ({
    getEstudioAnalitosById: async (estudioId: number) => {
        const queryParams = new URLSearchParams();
        queryParams.append('estudioId', estudioId.toString());
        const target = `${config.baseUrl}/Search/Estudio?${queryParams.toString()}`;

        return requestApi({
            method: 'GET',
            target,
        });
    },
}));
