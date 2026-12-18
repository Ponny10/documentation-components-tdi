import type {
    _IrradiacionBusquedaResponse,
    _ProcesarIrradiacionRequest,
} from 'models/bancoDeSangre/irradiacion';
import { requestApi } from 'utils/requestAPI';

export const irradiacionRequest = {
    buscarUnidad: async (unidadId: string): Promise<_ResponseApi<_IrradiacionBusquedaResponse>> =>
        requestApi({
            method: 'GET',
            target: `api/Irradiacion/Unidad/${encodeURIComponent(unidadId)}`,
            textLoading: 'Buscando unidad.',
        }),
    procesar: async (data: _ProcesarIrradiacionRequest): Promise<_ResponseApi<null>> =>
        requestApi({
            data,
            method: 'POST',
            target: 'api/Irradiacion/Procesar',
            textLoading: 'Procesando irradiación.',
        }),
};
