import { requestLocalApi } from 'utils/requestLocalAPI';
import type {
    _ImpresionMultipleResponse,
    _ImpresionMultipleRequest,
    _ImpresionMultipleLocalImpresionesResponse,
} from 'models/bancoDeSangre/impresionMultiple';
import { requestApi } from 'src/utils/requestAPI';

export const impresionMultipleRequest = {
    impresionesEtiquetasFragmentacion: async (
        request: _ImpresionMultipleRequest,
    ): Promise<_ResponseApi<_ImpresionMultipleResponse>> =>
        requestApi({
            method: 'POST',
            target: 'api/Impresiones/EtiquetasFragmentacion',
            data: request,
        }),
    imprimirFragmentacionesLocalImpresiones: async (
        request: _ImpresionMultipleResponse,
    ): Promise<_ResponseApi<_ImpresionMultipleLocalImpresionesResponse>> =>
        requestLocalApi({
            data: request,
            method: 'POST',
            target: 'imprimir/etiquetasfragmentacion',
            textLoading: 'Imprimiendo fragmentaciones.',
        }),
};
