import type {
    _BolsaFragmentacionSearchParams,
    _BolsaFragmentacionSearchResponse,
    _BolsaGrupoComponentesRequest,
    _BolsaGrupoComponentesResponse,
    _FragmentarBolsasRequest,
    _FragmentarBolsasResponse,
} from 'models/bancoDeSangre/bolsas';
import { requestApi } from 'src/utils/requestAPI';
import { catalogRequestFactoryApiCall } from 'store/sagas/administracion/catalogos/baseCatalog/catalogRequestFactoryApiCall';

export const bolsasRequest = catalogRequestFactoryApiCall<any, any>({
    baseUrl: 'api/Bolsa',
    comboUrl: () => `api/Bolsa/Combo`,
    searchUrl: () => `api/Bolsa/Search`,
}).extend((config) => ({
    bolsaFragmentacionSearch: async (
        params: _BolsaFragmentacionSearchParams,
    ): Promise<_ResponseApi<_BolsaFragmentacionSearchResponse>> => {
        const queryParams = new URLSearchParams();

        if (params.desde !== undefined && params.desde !== null && params.desde !== '') {
            queryParams.set('desde', params.desde.toString());
        }
        if (params.hasta !== undefined && params.hasta !== null && params.hasta !== '') {
            queryParams.set('hasta', params.hasta.toString());
        }

        return requestApi({
            method: 'GET',
            target: `${config.baseUrl}/Fragmentacion/Search?${queryParams.toString()}`,
        });
    },
    fragmentarBolsas: async (
        data: _FragmentarBolsasRequest,
    ): Promise<_ResponseApi<_FragmentarBolsasResponse>> => {
        return requestApi({
            method: 'POST',
            target: `${config.baseUrl}/Componentes/GetDatos`,
            data,
        });
    },
    bolsaGrupoComponentesCompatibilidad: async (
        data: _BolsaGrupoComponentesRequest,
    ): Promise<_ResponseApi<_BolsaGrupoComponentesResponse>> => {
        return requestApi({
            method: 'POST',
            target: `${config.baseUrl}/GrupoComponentesCompatibilidad`,
            data,
        });
    },
}));
