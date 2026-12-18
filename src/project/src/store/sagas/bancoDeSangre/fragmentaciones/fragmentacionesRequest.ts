import type {
    _Fragmentacion,
    _FragmentacionCompatibilidadBolsaRequest,
    _FragmentacionCompatibilidadBolsaResponse,
    _FragmentacionCrearPorFolioRequest,
    _FragmentacionDevolucionesBuscarBolsasRequest,
    _FragmentacionDevolucionesBuscarBolsasResponse,
    _FragmentacionResponse,
    _FragmentacionRevertirPorFolioRequest,
    _FragmentacionTransfusionesBuscarBolsasRequest,
    _FragmentacionTransfusionesBuscarBolsasResponse,
} from 'models/bancoDeSangre/fragmentaciones';
import { requestApi } from 'src/utils/requestAPI';
import { catalogRequestFactoryApiCall } from 'store/sagas/administracion/catalogos/baseCatalog/catalogRequestFactoryApiCall';

export const fragmentacionesRequest = catalogRequestFactoryApiCall<any, _FragmentacionResponse>({
    baseUrl: 'api/Fragmentacion',
    comboUrl: () => `api/Fragmentacion/Combo`,
    searchUrl: () => `api/Fragmentacion/Search`,
}).extend((config) => ({
    compatibilidadBolsa: async (
        data: _FragmentacionCompatibilidadBolsaRequest,
    ): Promise<_ResponseApi<_FragmentacionCompatibilidadBolsaResponse>> =>
        requestApi({
            method: 'POST',
            target: `${config.baseUrl}/Compatibilidad/Bolsa`,
            data,
        }),
    crearPorFolio: async (
        data: _FragmentacionCrearPorFolioRequest,
    ): Promise<_ResponseApi<_Fragmentacion>> =>
        requestApi({
            method: 'POST',
            data,
            target: `${config.baseUrl}/Create/PorFolio`,
        }),
    revertirPorFolio: async (
        data: _FragmentacionRevertirPorFolioRequest,
    ): Promise<_ResponseApi<_Fragmentacion>> =>
        requestApi({
            method: 'POST',
            data,
            target: `${config.baseUrl}/Revertir/PorFolio`,
        }),
    pasarAAlmacen: async (bolsaId: number): Promise<_ResponseApi<_Fragmentacion[]>> =>
        requestApi({
            method: 'POST',
            target: `${config.baseUrl}/Bolsa/${bolsaId}/PasarAAlmacen`,
        }),
    devolucionesBuscarBolsas: async (
        data: _FragmentacionDevolucionesBuscarBolsasRequest,
    ): Promise<_ResponseApi<_FragmentacionDevolucionesBuscarBolsasResponse>> =>
        requestApi({
            method: 'POST',
            data,
            target: `${config.baseUrl}/Devoluciones/BuscarBolsas`,
        }),
    transfusionesBuscarBolsas: async (
        data: _FragmentacionTransfusionesBuscarBolsasRequest,
    ): Promise<_ResponseApi<_FragmentacionTransfusionesBuscarBolsasResponse>> =>
        requestApi({
            method: 'POST',
            target: `${config.baseUrl}/Transfusiones/BuscarBolsas`,
            data,
        }),
}));
