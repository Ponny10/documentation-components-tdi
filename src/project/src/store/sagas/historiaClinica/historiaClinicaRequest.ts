import type {
    _HistoriaClinicaRequest,
    _PayloadAutorizarHistoriaClinica,
    _ReporteHistoriaClinicaResponse,
} from 'models/historiaClinica';
import { requestApi } from 'src/utils/requestAPI';
import { requestLocalApi } from 'src/utils/requestLocalAPI';

export const historiaClinicaRequest = {
    getHistoriaClinica: async (id: number) =>
        requestApi({
            method: 'GET',
            target: `api/HistoriaClinica/${id}`,
        }),
    getEncuesta: async (ingresoId: number) =>
        requestApi({
            method: 'GET',
            target: `api/EncuestaIngreso/${ingresoId}/EncuestaResult`,
        }),
    getMedicionesHC: async (ingresoId: number) =>
        requestApi({
            method: 'GET',
            target: `api/Ingreso/GetRespuestas/${ingresoId}`,
        }),
    getTipoRechazo: async () =>
        requestApi({
            method: 'GET',
            target: `api/TipoRechazo/Combo`,
        }),
    getMotivosRechazoPorTipo: async (tipoRechazoId: number) =>
        requestApi({
            method: 'GET',
            target: `api/MotivoRechazo/Combo/Tipo/${tipoRechazoId}`,
        }),
    getIngresoRechazo: async (ingresoId: number) =>
        requestApi({
            method: 'GET',
            target: `api/HistoriaClinica/MotivosRechazos/${ingresoId}`,
        }),
    guardarHistoriaClinica: async (data: _HistoriaClinicaRequest) =>
        requestApi({
            method: 'POST',
            target: `api/HistoriaClinica/GuardarHistoriaClinica`,
            data,
        }),
    autorizarHistoriaClinica: async ({ id, password }: _PayloadAutorizarHistoriaClinica) =>
        requestApi({
            method: 'POST',
            target: `api/HistoriaClinica/AutorizarHistoriaClinica/${id}`,
            data: { password },
        }),
    visualizarReporteLocalImpresiones: async ({
        id,
    }: {
        id: number;
    }): Promise<_ResponseApi<_ReporteHistoriaClinicaResponse>> =>
        requestLocalApi({
            method: 'POST',
            target: 'imprimir/ingreso/ver/historiaclinica',
            data: { ingresoId: id },
        }),
    imprimirReporteLocalImpresiones: async ({ id }: { id: number }) =>
        requestLocalApi({
            method: 'POST',
            target: 'imprimir/ingreso/historiaclinica',
            data: { ingresoId: id },
        }),
};
