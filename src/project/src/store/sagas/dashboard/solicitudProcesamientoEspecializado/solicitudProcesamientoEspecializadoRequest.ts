import type {
    _SolicitudProcesamientoCreateRequest,
    _SolicitudProcesamientoDetalleDeleteRequest,
    _SolicitudProcesamientoEspecializado,
    _SolicitudProcesamientoFragmentacionDisponible,
    _SolicitudProcesamientoIniciarProcesoRequest,
    _SolicitudProcesamientoIrradiacionCreateRequest,
    _SolicitudProcesamientoLavadoCreateRequest,
    _SolicitudProcesamientoProcesarRequest,
    _SolicitudProcesamientoRechazarRequest,
    _SolicitudProcesamientoReconstituidoCreateRequest,
    _SolicitudProcesamientoValidarRequest,
} from 'models/dashboard/solicitudProcesamientoEspecializado';
import { requestApi } from 'utils/requestAPI';

export const solicitudProcesamientoEspecializadoRequest = {
    getCatalogos: (): Promise<
        [
            _ResponseApi<_ItemCatalog[]>,
            _ResponseApi<_ItemCatalog[]>,
            _ResponseApi<_SolicitudProcesamientoFragmentacionDisponible[]>,
            _ResponseApi<_SolicitudProcesamientoFragmentacionDisponible[]>,
            _ResponseApi<_SolicitudProcesamientoFragmentacionDisponible[]>,
        ]
    > =>
        Promise.all([
            requestApi<_ItemCatalog[]>({ method: 'GET', target: 'api/Procedimiento/Combo' }),
            requestApi<_ItemCatalog[]>({
                method: 'GET',
                target: 'api/indicacion-irradiacion/Combo',
            }),
            requestApi<_SolicitudProcesamientoFragmentacionDisponible[]>({
                method: 'GET',
                target: 'api/Fragmentacion/Disponibles',
            }),
            requestApi<_SolicitudProcesamientoFragmentacionDisponible[]>({
                method: 'GET',
                target: 'api/Fragmentacion/PaquetesDisponibles',
            }),
            requestApi<_SolicitudProcesamientoFragmentacionDisponible[]>({
                method: 'GET',
                target: 'api/Fragmentacion/PlasmasDisponibles',
            }),
        ]),
    getBySolicitud: (
        solicitudId: number,
    ): Promise<_ResponseApi<_SolicitudProcesamientoEspecializado[]>> =>
        requestApi({
            method: 'GET',
            target: `api/solicitud-procesamiento-especializado/solicitud/${solicitudId}`,
        }),
    create: (
        data: _SolicitudProcesamientoCreateRequest,
    ): Promise<_ResponseApi<_SolicitudProcesamientoEspecializado>> =>
        requestApi({
            method: 'POST',
            target: 'api/solicitud-procesamiento-especializado',
            data,
        }),
    addLavado: (
        id: number,
        data: _SolicitudProcesamientoLavadoCreateRequest,
    ): Promise<_ResponseApi<_SolicitudProcesamientoEspecializado>> =>
        requestApi({
            method: 'POST',
            target: `api/solicitud-procesamiento-especializado/${id}/lavado`,
            data,
        }),
    addReconstituido: (
        id: number,
        data: _SolicitudProcesamientoReconstituidoCreateRequest,
    ): Promise<_ResponseApi<_SolicitudProcesamientoEspecializado>> =>
        requestApi({
            method: 'POST',
            target: `api/solicitud-procesamiento-especializado/${id}/reconstituido`,
            data,
        }),
    addIrradiacion: (
        id: number,
        data: _SolicitudProcesamientoIrradiacionCreateRequest,
    ): Promise<_ResponseApi<_SolicitudProcesamientoEspecializado>> =>
        requestApi({
            method: 'POST',
            target: `api/solicitud-procesamiento-especializado/${id}/irradiacion`,
            data,
        }),
    deleteDetalle: ({
        id,
        tipoDetalle,
    }: _SolicitudProcesamientoDetalleDeleteRequest): Promise<_ResponseApi<null>> =>
        requestApi({
            method: 'DELETE',
            target: `api/solicitud-procesamiento-especializado/detalle/${tipoDetalle}/${id}`,
        }),
    validar: ({
        id,
        medicoValidaBancoFk,
    }: _SolicitudProcesamientoValidarRequest): Promise<
        _ResponseApi<_SolicitudProcesamientoEspecializado>
    > =>
        requestApi({
            method: 'POST',
            target: `api/solicitud-procesamiento-especializado/${id}/validar`,
            data: { medicoValidaBancoFk },
        }),
    rechazar: ({
        id,
        observaciones,
    }: _SolicitudProcesamientoRechazarRequest): Promise<
        _ResponseApi<_SolicitudProcesamientoEspecializado>
    > =>
        requestApi({
            method: 'POST',
            target: `api/solicitud-procesamiento-especializado/${id}/rechazar`,
            data: { observaciones },
        }),
    iniciarProceso: ({
        id,
    }: _SolicitudProcesamientoIniciarProcesoRequest): Promise<
        _ResponseApi<_SolicitudProcesamientoEspecializado>
    > =>
        requestApi({
            method: 'POST',
            target: `api/solicitud-procesamiento-especializado/${id}/iniciar-proceso`,
        }),
    procesar: ({
        id,
        lavadoFragmentacionResultadoFk,
        reconstituidoSangreReconstituidaFk,
        irradiacionFragmentacionResultadoFk,
    }: _SolicitudProcesamientoProcesarRequest): Promise<
        _ResponseApi<_SolicitudProcesamientoEspecializado>
    > =>
        requestApi({
            method: 'POST',
            target: `api/solicitud-procesamiento-especializado/${id}/procesar`,
            data: {
                lavadoFragmentacionResultadoFk,
                reconstituidoSangreReconstituidaFk,
                irradiacionFragmentacionResultadoFk,
            },
        }),
};
