import { requestApi } from 'utils/requestAPI';
import { privados, resolveEndpointVersion } from 'utils/apiEndpoints';
import type {
    _GuardarIngresoExternoManualPrivadoV1Request,
    _GuardarIngresoExternoManualPrivadoV1Response,
} from 'models/bancoDeSangre/ingresosExternos/privados/v1';
import type {
    _GuardarIngresoExternoRequest,
    _IngresoExterno,
    _IngresoExternoComponentesRequest,
    _IngresoExternoComponentesResponse,
    _IngresoExternoSaveRequest,
    _IngresoExternoSearchRequest,
    _IngresoExternoSearchResponse,
    _IngresoExternoVisualizar,
} from 'models/bancoDeSangre/ingresosExternos';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';

export const ingresosExternosRequest = {
    getById: (id: number): Promise<_ResponseApi<_IngresoExternoVisualizar>> =>
        requestApi({ method: 'GET', target: `api/IngresosExternos/${id}` }),
    search: (
        params: _IngresoExternoSearchRequest,
    ): Promise<_ResponseApi<_IngresoExternoSearchResponse>> => {
        const query = new URLSearchParams({
            page: String(params.page),
            pageSize: String(params.pageSize),
        });
        if (params.busqueda.trim()) query.append('Busqueda', params.busqueda.trim());

        return requestApi({
            method: 'GET',
            target: `api/IngresosExternos/Search?${query.toString()}`,
        });
    },
    getConexionesUnidadMedica: (): Promise<_ResponseApi<_ItemCatalog[]>> =>
        requestApi({ method: 'GET', target: 'api/ConexionUnidadMedica/Combo' }),
    getComponentes: ({
        fechaExtraccion,
    }: _IngresoExternoComponentesRequest): Promise<
        _ResponseApi<_IngresoExternoComponentesResponse>
    > =>
        requestApi({
            method: 'GET',
            target: `api/Componente/ActivosParaRecepcion?fechaExtraccion=${fechaExtraccion}`,
        }),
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
    save: ({ data }: _IngresoExternoSaveRequest): Promise<_ResponseApi<_IngresoExterno>> =>
        requestApi({
            method: 'POST',
            target: `api/IngresoExternoOrchestrator`,
            data,
            textLoading: 'Procesando su información, espere un momento.',
        }),
    guardarIngresoExterno: (
        data: _GuardarIngresoExternoRequest,
    ): Promise<_ResponseApi<_IngresoExterno | _GuardarIngresoExternoManualPrivadoV1Response>> => {
        const version = resolveEndpointVersion('ingresoExternoManual', 'batch');
        const loading = {
            textLoading: 'Procesando su información, espere un momento.',
            isLoading: true,
        };
        if (version === undefined) {
            return requestApi<_IngresoExterno>({
                method: 'POST',
                target: 'api/IngresosExternosManualesOrchestador/Batch',
                data,
                ...loading,
            });
        }

        const payload = {
            ...data,
            detalles: data.detalles.map(({ idee: _idee, ...detalle }) => detalle),
        } satisfies _GuardarIngresoExternoManualPrivadoV1Request;

        return requestApi<_GuardarIngresoExternoManualPrivadoV1Response>({
            ...privados.ingresoExternoManual.batch[version],
            data: payload,
            ...loading,
        });
    },
};
