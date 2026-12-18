import { requestApi } from 'utils/requestAPI';
import { requestLocalApi } from 'utils/requestLocalAPI';
import type {
    _EgresoExternoPuestoSangrado,
    _EgresoExternoPuestoSangradoCreateRequest,
    _EgresoExternoPuestoSangradoSearchApiResponse,
    _EgresoExternoPuestoSangradoSearchRequest,
    _EgresoExternoPuestoSangradoUnidadDisponible,
} from 'models/bancoDeSangre/egresosExternosPuestoSangrado';

const controller = 'api/EgresoExternoPuestoSangrado';

export const egresosExternosPuestoSangradoRequest = {
    search: async (
        params: _EgresoExternoPuestoSangradoSearchRequest,
    ): Promise<_ResponseApi<_EgresoExternoPuestoSangradoSearchApiResponse>> => {
        const queryParams = new URLSearchParams({
            page: params.page.toString(),
            pageSize: params.pageSize.toString(),
        });

        if (params.busqueda.trim()) queryParams.append('Busqueda', params.busqueda.trim());

        return requestApi({
            method: 'GET',
            target: `${controller}/Search?${queryParams.toString()}`,
            textLoading: 'Obteniendo egresos externos de puesto de sangrado.',
        });
    },
    getById: async (
        id: number,
    ): Promise<
        _ResponseApi<
            | _EgresoExternoPuestoSangrado
            | {
                  data?: _EgresoExternoPuestoSangrado;
                  Data?: _EgresoExternoPuestoSangrado;
              }
        >
    > =>
        requestApi({
            method: 'GET',
            target: `${controller}/${id}`,
        }),
    getAvailableUnits: async (): Promise<
        _ResponseApi<_EgresoExternoPuestoSangradoUnidadDisponible[]>
    > =>
        requestApi({
            method: 'GET',
            target: 'api/Fragmentacion/FragmentacionesSTDisponibles',
        }),
    getAvailableUnitByBolsa: async (
        bolsa: string,
    ): Promise<_ResponseApi<_EgresoExternoPuestoSangradoUnidadDisponible>> =>
        requestApi({
            method: 'GET',
            target: `api/Fragmentacion/FragmentacionSTDisponible/${encodeURIComponent(bolsa)}`,
        }),
    getCombos: async (): Promise<_ResponseApi<_ItemCatalog[]>> =>
        requestApi<_ItemCatalog[]>({ method: 'GET', target: 'api/UnidadMedica/Combo' }),
    getMotivosSalida: async (): Promise<_ResponseApi<_ItemCatalog[]>> =>
        requestApi<_ItemCatalog[]>({ method: 'GET', target: 'api/MotivoSalida/Combo' }),
    create: async (
        data: _EgresoExternoPuestoSangradoCreateRequest,
    ): Promise<_ResponseApi<_EgresoExternoPuestoSangrado>> =>
        requestApi({
            data,
            method: 'POST',
            target: controller,
            textLoading: 'Guardando egreso externo de puesto de sangrado.',
        }),
    printComprobante: async (egresoExternoPuestoSangradoId: number): Promise<_ResponseApi<null>> =>
        requestLocalApi({
            data: {
                EgresoExternoPuestoSangradoId: egresoExternoPuestoSangradoId,
            },
            method: 'POST',
            target: 'imprimir/salida/enviocomponentescentrocolecta',
            textLoading: 'Imprimiendo comprobante.',
        }),
    viewComprobante: async (
        egresoExternoPuestoSangradoId: number,
    ): Promise<_ResponseApi<{ url: string }>> =>
        requestLocalApi({
            data: {
                EgresoExternoPuestoSangradoId: egresoExternoPuestoSangradoId,
            },
            method: 'POST',
            target: 'imprimir/salida/ver/enviocomponentescentrocolecta',
            textLoading: 'Obteniendo comprobante.',
        }),
};
