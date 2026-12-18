import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import type {
    _SearchBolsa,
    _SearchBolsaResponse,
    _SolicitudCancelRequest,
    _SolicitudCompatibilidadesCreateBatchConOrdenRequest,
    _SolicitudCompatibilidadesCreateBatchConOrdenResponse,
    _SolicitudCompatibilidadesFragmentacionGridRequest,
    _SolicitudCompatibilidadesFragmentacionGridResponse,
    _SolicitudCompatibilidadesSearchCompatibilidadesRequest,
    _SolicitudCompatibilidadesValidarFragmentacionRequest,
    _SolicitudCompatibilidadesValidarFragmentacionResponse,
    _SolicitudCreateRequest,
    _SolicitudCompatibilidadFila,
    _SolicitudImpresionResponse,
    _SolicitudVisualizacionResponse,
    _SolicitudEventosAdversosRequest,
    _SolicitudOrdenLaboratorio,
    _SolicitudPaciente,
    _SolicitudPacienteSearchRequest,
    _SolicitudRow,
    _SolicitudSearchRequest,
    _SolicitudTransfusion,
    _SolicitudTransfusionRequest,
    _SolicitudTransfusionUnit,
} from 'models/dashboard/solicitud';
import { requestApi } from 'utils/requestAPI';
import { requestLocalApi } from 'utils/requestLocalAPI';

type _DiagnosticoSearchResponse = {
    data?: { results?: Array<_ItemCatalog & { diagnosticoId?: number }> };
    results?: Array<_ItemCatalog & { diagnosticoId?: number }>;
};

export const solicitudRequest = {
    imprimirEtiquetasCompatibilidad: (
        compatibilidadId: number,
    ): Promise<_ResponseApi<_SolicitudImpresionResponse>> =>
        requestLocalApi({
            method: 'POST',
            target: 'imprimir/etiquetascompatibilidad',
            data: { compatibilidadid: compatibilidadId },
        }),
    imprimirEtiquetasCruzada: (
        compatibilidadId: number,
    ): Promise<_ResponseApi<_SolicitudImpresionResponse>> =>
        requestLocalApi({
            method: 'POST',
            target: 'imprimir/etiquetascruzada',
            data: { compatibilidadid: compatibilidadId },
        }),
    imprimirEtiquetas: (solicitudId: number): Promise<_ResponseApi<_SolicitudImpresionResponse>> =>
        requestLocalApi({
            method: 'POST',
            target: 'imprimir/etiquetassolicitud',
            data: { solicitudid: solicitudId },
        }),
    imprimirReporte: (solicitudId: number): Promise<_ResponseApi<_SolicitudImpresionResponse>> =>
        requestLocalApi({
            method: 'POST',
            target: 'imprimir/reportes/solicitud/solicitudtransfusion',
            data: { solicitudid: solicitudId },
        }),
    visualizarReporte: (
        solicitudId: number,
    ): Promise<_ResponseApi<_SolicitudVisualizacionResponse>> =>
        requestLocalApi({
            method: 'POST',
            target: 'imprimir/reportes/solicitud/ver/solicitudtransfusion',
            data: { solicitudid: solicitudId },
        }),
    search: (
        params: _SolicitudSearchRequest,
    ): Promise<_ResponseApi<_ResponseApiData<_SolicitudRow>>> => {
        const query = new URLSearchParams({
            page: String(params.page),
            pageSize: String(params.pageSize),
            paciente: params.paciente.trim(),
            fechaInicio: params.fechaInicio ?? new Date().toISOString(),
        });
        if (params.fechaFin?.trim()) query.append('FechaFin', params.fechaFin);
        return requestApi({ method: 'GET', target: `api/solicitud?${query.toString()}` });
    },
    searchDiagnosticos: (busqueda: string): Promise<_ResponseApi<_DiagnosticoSearchResponse>> => {
        const query = new URLSearchParams({ page: '1', pageSize: '10' });
        if (busqueda.trim()) query.append('Busqueda', busqueda.trim());
        return requestApi({
            method: 'GET',
            target: `api/Diagnostico/Combo/Search?${query.toString()}`,
        });
    },
    searchBolsa: (data: _SearchBolsa): Promise<_ResponseApi<_SearchBolsaResponse>> =>
        requestApi({
            data: {
                bolsaClave: data.bolsaClave,
                componente: data.componente,
                solicitudFk: data.solicitudId,
            },
            method: 'POST',
            target: `api/Fragmentacion/Transfusiones/BuscarBolsas`,
        }),
    searchPacientes: (
        params: _SolicitudPacienteSearchRequest,
    ): Promise<_ResponseApi<_ResponseApiData<_SolicitudPaciente>>> => {
        const query = new URLSearchParams({
            page: String(params.page),
            pageSize: String(params.pageSize),
        });
        if (params.nombre.trim()) query.append('Nombre', params.nombre.trim());
        if (params.apellidoPaterno.trim()) {
            query.append('ApPaterno', params.apellidoPaterno.trim());
        }
        if (params.apellidoMaterno.trim()) {
            query.append('ApMaterno', params.apellidoMaterno.trim());
        }
        return requestApi({
            method: 'GET',
            target: `api/PacienteIngreso/Search?${query.toString()}`,
        });
    },
    getPrioridades: (): Promise<_ResponseApi<_ItemCatalog[]>> =>
        requestApi({ method: 'GET', target: 'api/PrioridadSolicitud/Combo' }),
    getEstados: (): Promise<_ResponseApi<_ItemCatalog[]>> =>
        requestApi({ method: 'GET', target: 'api/EstadoTransfusiones/Combo' }),
    getEventosAdversos: (): Promise<_ResponseApi<_ItemCatalog[]>> =>
        requestApi({ method: 'GET', target: 'api/EventoAdverso/Combo' }),
    create: (data: _SolicitudCreateRequest): Promise<_ResponseApi<_SolicitudRow>> =>
        requestApi({ method: 'POST', target: 'api/solicitud', data }),
    cancel: ({
        solicitudId,
        ...data
    }: _SolicitudCancelRequest): Promise<_ResponseApi<_SolicitudRow>> =>
        requestApi({ method: 'PUT', target: `api/solicitud/${solicitudId}/cancelar`, data }),
    getTransfusionUnits: (
        solicitudId: number,
    ): Promise<_ResponseApi<_SolicitudTransfusionUnit[]>> =>
        requestApi({
            method: 'GET',
            target: `api/solicitud/${solicitudId}/transfusion/unidades`,
        }),
    getTransfusiones: (solicitudId: number): Promise<_ResponseApi<_SolicitudTransfusion[]>> => {
        return requestApi({
            method: 'GET',
            target: `api/transfusiones/${solicitudId}`,
        });
    },
    transfuse: ({
        solicitudId,
        ...data
    }: _SolicitudTransfusionRequest): Promise<_ResponseApi<_SolicitudRow>> =>
        requestApi({ method: 'POST', target: `api/solicitud/${solicitudId}/transfusion`, data }),
    saveEventosAdversos: ({
        solicitudId,
        ...data
    }: _SolicitudEventosAdversosRequest): Promise<_ResponseApi<_SolicitudRow>> =>
        requestApi({
            method: 'POST',
            target: `api/solicitud/${solicitudId}/eventos-adversos`,
            data,
        }),
    getOrdenesLaboratorio: (
        solicitudId: number,
    ): Promise<_ResponseApi<_SolicitudOrdenLaboratorio[]>> =>
        requestApi({ method: 'GET', target: `api/solicitud/${solicitudId}/ordenes` }),
    getPreferences: (vistaId: number): Promise<_ResponseApi<_OrderColumnsResponse[]>> =>
        requestApi({
            method: 'GET',
            target: `api/VistaColumnaByUsuario/Vista/${vistaId}/Preferences`,
        }),
    updatePreferences: (
        data: _OrderColumnsRequest[],
    ): Promise<_ResponseApi<_OrderColumnsResponse[]>> =>
        requestApi({
            method: 'POST',
            target: `api/VistaColumnaByUsuario/Vista/${data[0].vistaId}/Preferences`,
            data,
        }),
    solicitudCompatibilidadesValidarFragmentacion: (
        data: _SolicitudCompatibilidadesValidarFragmentacionRequest,
    ): Promise<_ResponseApi<_SolicitudCompatibilidadesValidarFragmentacionResponse>> =>
        requestApi({
            method: 'POST',
            target: `api/SolicitudCompatibilidades/ValidarFragmentacion`,
            data,
        }),
    solicitudCompatibilidadesSearchCompatibilidades: (
        data: _SolicitudCompatibilidadesSearchCompatibilidadesRequest,
    ): Promise<_ResponseApi<_ResponseApiData<_SolicitudCompatibilidadFila>>> =>
        requestApi({
            method: 'POST',
            target: 'api/SolicitudCompatibilidades/Search/Compatibilidades',
            data,
        }),
    solicitudCompatibilidadesFragmentacionGrid: (
        data: _SolicitudCompatibilidadesFragmentacionGridRequest,
    ): Promise<_ResponseApi<_SolicitudCompatibilidadesFragmentacionGridResponse>> =>
        requestApi({
            method: 'POST',
            target: 'api/SolicitudCompatibilidades/FragmentacionGrid',
            data,
        }),
    solicitudCompatibilidadesCreateBatchConOrden: (
        data: _SolicitudCompatibilidadesCreateBatchConOrdenRequest,
    ): Promise<
        _ResponseApi<
            | _SolicitudCompatibilidadesCreateBatchConOrdenResponse
            | _SolicitudCompatibilidadesCreateBatchConOrdenResponse[]
        >
    > =>
        requestApi({
            method: 'POST',
            target: 'api/SolicitudCompatibilidades/Create/Batch/ConOrden',
            data,
        }),
};
