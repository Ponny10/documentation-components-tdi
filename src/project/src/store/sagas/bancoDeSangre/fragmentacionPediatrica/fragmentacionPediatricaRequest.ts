import { requestApi } from 'src/utils/requestAPI';
import type {
    _FragmentacionPediatricaResponse,
    _SearchTreeFragmentacionPediatrica,
    _SearchUnidadFRResponse,
    _DividirFragmentacionPediatrica,
    _FragmentacionPediatricaFragmentoFinal,
    _RevertirFragmentacionPediatrica,
} from 'models/bancoDeSangre/fragmentacionPediatrica';

export const fragmentacionPediatricaRequest = {
    searchUnidadFragmentacionPediatrica: async (
        bolsaFolio: string,
    ): Promise<_ResponseApi<_SearchUnidadFRResponse>> =>
        requestApi({
            data: { bolsaFolio },
            isLoading: false,
            method: 'POST',
            target: 'api/Bolsa/GrupoComponentes',
        }),
    searchTreeFragmentacionPediatrica: async (
        data: _SearchTreeFragmentacionPediatrica,
    ): Promise<_ResponseApi<_FragmentacionPediatricaResponse>> =>
        requestApi({
            data: {
                bolsaClave: data.folioBolsa,
                componenteFk: data.componenteFk,
            },
            isLoading: false,
            method: 'POST',
            target: `api/Fragmentacion/Bolsas/estructura-fragmentacion-pediatrica`,
        }),
    dividirFragmentacionPediatrica: async (
        data: _DividirFragmentacionPediatrica,
    ): Promise<_ResponseApi<unknown>> =>
        requestApi({
            data,
            isLoading: false,
            method: 'POST',
            target: 'api/Fragmentacion/Pediatricas',
        }),
    revertirFragmentacionPediatrica: async (
        data: _RevertirFragmentacionPediatrica,
    ): Promise<_ResponseApi<unknown>> =>
        requestApi({
            data,
            isLoading: false,
            method: 'POST',
            target: 'api/Fragmentacion/Pediatricas/Revertir',
        }),
};
