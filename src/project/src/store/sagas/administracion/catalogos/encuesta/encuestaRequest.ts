import type { _SchemaEncuesta } from 'pages/administracion/catalogos/encuesta/schemaEncuesta';
import { catalogRequestFactoryApiCall } from '../baseCatalog/catalogRequestFactoryApiCall';
import type {
    _EncuestaCompleteResponse,
    _EncuestaRequest,
    _EncuestaResponse,
} from 'models/administracion/catalogos/encuesta';
import { requestApi } from 'src/utils/requestAPI';
import type { _EncuestaCompleteBodyRequest } from 'models/administracion/catalogos/encuestaSeccion';

export const encuestaRequest = catalogRequestFactoryApiCall<_EncuestaRequest, _EncuestaResponse>({
    baseUrl: 'api/Encuesta',
    comboUrl: (id?: number) => `api/Encuesta/Combo/${id}`,
    searchUrl: () => `api/Encuesta/Search`,
}).extend((config) => ({
    getEncuestaComplete: async (id: number): Promise<_ResponseApi<_EncuestaCompleteResponse>> =>
        requestApi({
            method: 'GET',
            target: `${config.baseUrl}/${id}/completa`,
        }),
    createComplete: async (
        data: _EncuestaCompleteBodyRequest,
    ): Promise<_ResponseApi<_EncuestaCompleteResponse>> =>
        requestApi({
            method: 'POST',
            target: `${config.baseUrl}/create-complete`,
            data,
        }),
}));
