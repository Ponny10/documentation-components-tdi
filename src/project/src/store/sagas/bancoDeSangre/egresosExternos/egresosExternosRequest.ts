import type {
    _AlmacenBolsaSearchParams,
    _AlmacenBolsaSearchResponse,
} from 'models/bancoDeSangre/almacenBolsas';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import type {
    _EgresoExternoRequest,
    _EgresoExternoResponse,
    _EgresoExternoSearch,
} from 'models/bancoDeSangre/egresosExternos';
import { requestApi } from 'src/utils/requestAPI';
import { requestLocalApi } from 'utils/requestLocalAPI';

const getData = (egresoExternoPuestoSangradoId: number) => ({
    EgresoExternoPuestoSangradoId: egresoExternoPuestoSangradoId,
});

export const egresosExternosRequest = {
    create: (data: _EgresoExternoRequest): Promise<_ResponseApi<_EgresoExternoResponse>> =>
        requestApi({ method: 'POST', target: 'api/EgresosExternos', data }),
    getByClave: (clave: string): Promise<_ResponseApi<_EgresoExternoResponse>> =>
        requestApi({
            method: 'GET',
            target: `api/EgresosExternos/GetByClave/${encodeURIComponent(clave)}`,
        }),
    searchBolsas: (
        params: _AlmacenBolsaSearchParams,
    ): Promise<_ResponseApi<_AlmacenBolsaSearchResponse>> => {
        const query = new URLSearchParams({
            almacen: 'true',
            page: String(params.page),
            pageSize: String(params.pageSize),
        });
        query.append('EstatusFragmentacionId', String(params.EstatusFragmentacionId ?? 1));
        if (params.BolsaClave?.trim()) query.set('Busqueda', params.BolsaClave.trim());
        if (!params.IsCaducado) query.set('IsCaducado', '');
        return requestApi({ method: 'GET', target: `api/Bolsa/Almacen/Search?${query}` });
    },
    getEgresosExternosSearch: async (
        props: _EgresoExternoSearch,
    ): Promise<_ResponseApi<_ResponseApiData<_EgresoExternoResponse>>> => {
        const query = new URLSearchParams({
            page: String(props.page),
            pageSize: String(props.pageSize),
        });
        if (props.busqueda.trim()) query.append('Busqueda', props.busqueda.trim());
        return requestApi({
            method: 'GET',
            target: `api/EgresosExternos/Search?${query}`,
        });
    },
    deleteEgresoExterno: (id: number): Promise<_ResponseApi<null>> =>
        requestApi({
            method: 'DELETE',
            target: `api/EgresosExternos/${id}`,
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
    printComprobante: async (egresoExternoPuestoSangradoId: number): Promise<_ResponseApi<null>> =>
        requestLocalApi({
            data: getData(egresoExternoPuestoSangradoId),
            method: 'POST',
            target: 'imprimir/salida/enviocomponentescentrocolecta',
            textLoading: 'Imprimiendo comprobante.',
        }),
    viewComprobante: async (
        egresoExternoPuestoSangradoId: number,
    ): Promise<_ResponseApi<{ url: string }>> =>
        requestLocalApi({
            data: getData(egresoExternoPuestoSangradoId),
            method: 'POST',
            target: 'imprimir/salida/ver/enviocomponentescentrocolecta',
            textLoading: 'Obteniendo comprobante.',
        }),
};
