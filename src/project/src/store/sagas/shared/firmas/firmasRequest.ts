import type {
    _FirmaRequest,
    _FirmasQueryPayload,
    _FirmasResponse,
    _GuardarFirmasRequest,
    _TipoReporteFirmas,
} from 'models/general/firmas';
import { requestApi } from 'src/utils/requestAPI';
import { uploadRequest } from 'utils/requestFormData';

const REPORTE_TARGETS: Record<_TipoReporteFirmas, string> = {
    historiaClinica: 'HistoriaClinicaFBS1',
    ingreso: 'ConcentimientoInformado',
};

const firmaFormData = (firma: _FirmaRequest, fileName: string) => {
    const data = new FormData();

    data.append('Activa', firma.Activa.toString());
    data.append('Archivo', firma.Archivo, fileName);
    data.append('FechaFirma', firma.FechaFirma);
    data.append('IngresoFk', firma.IngresoFk.toString());

    return data;
};

export const firmasRequest = {
    getFirmasExistentes: async ({ ingresoFk, tipo }: _FirmasQueryPayload) =>
        requestApi<_FirmasResponse>({
            method: 'GET',
            target: `api/ReportesFirmados/${REPORTE_TARGETS[tipo]}/${ingresoFk}`,
        }),
    getFirmas: async ({ ingresoFk, tipo }: _FirmasQueryPayload) =>
        requestApi<_FirmasResponse[]>({
            method: 'GET',
            target: `api/ReportesFirmados/Firmas/${REPORTE_TARGETS[tipo]}/${ingresoFk}`,
        }),
    guardarFirmas: async (
        localFirmas: _GuardarFirmasRequest,
        tipo: _TipoReporteFirmas,
    ): Promise<_ResponseApi<unknown[]>> => {
        const reporte = REPORTE_TARGETS[tipo];
        const requests: Promise<_ResponseApi<unknown>>[] = [];

        if (localFirmas.donador) {
            requests.push(
                uploadRequest({
                    method: 'POST',
                    target: `api/ReportesFirmados/Donador/${reporte}`,
                    data: firmaFormData(localFirmas.donador, 'firma-donador.jpg'),
                }),
            );
        }

        if (localFirmas.medico) {
            requests.push(
                uploadRequest({
                    method: 'POST',
                    target: `api/ReportesFirmados/Medico/${reporte}`,
                    data: firmaFormData(localFirmas.medico, 'firma-medico.jpg'),
                }),
            );
        }

        const responses = await Promise.all(requests);
        const failedResponse = responses.find((response) => !response.success);

        if (failedResponse && !failedResponse.success) return failedResponse;

        return {
            success: true,
            data: responses.map((response) => (response.success ? response.data : null)),
        };
    },
};
