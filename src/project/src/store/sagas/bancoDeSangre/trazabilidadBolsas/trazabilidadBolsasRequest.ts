import { requestApi } from 'utils/requestAPI';
import type {
    _SearchTrazabilidadBolsaResponse,
    _TrazabilidadFragmentacion,
    _TrazabilidadBiometria,
    _TrazabilidadBiologiaMolecular,
    _TrazabilidadSerologia,
    _TrazabilidadGrupoABO,
    _TrazabilidadPruebasCruzadasEritrocitos,
    _TrazabilidadRequest,
    _TrazabilidadComponente,
    _TrazabilidadTransfusion,
    _TrazabilidadSolicitudCompatibilidad,
    _TrazabilidadReservacion,
    _TrazabilidadMovimiento,
} from 'models/bancoDeSangre/trazabilidadBolsas';

const buildSearchQuery = ({
    bolsaClave,
    page,
    pageSize,
    nombreDonador,
    apPaterno,
    apMaterno,
}: _TrazabilidadRequest) => {
    const query = new URLSearchParams({
        page: String(page ?? 1),
        pageSize: String(pageSize ?? 100),
    });
    if (bolsaClave != null) query.set('BolsaClave', String(bolsaClave));
    if (nombreDonador?.trim()) query.set('Nombre', nombreDonador.trim());
    if (apPaterno?.trim()) query.set('ApPaterno', apPaterno.trim());
    if (apMaterno?.trim()) query.set('ApMaterno', apMaterno.trim());

    return query.toString();
};

export const trazabilidadBolsasRequest = {
    searchMovimientos: (
        params: _TrazabilidadRequest,
    ): Promise<_ResponseApi<_ResponseApiData<_TrazabilidadMovimiento>>> =>
        requestApi({
            method: 'GET',
            target: `api/HistoricoMovimientoBolsa/Search?${buildSearchQuery(params)}`,
        }),
    searchReservaciones: (
        params: _TrazabilidadRequest,
    ): Promise<_ResponseApi<_ResponseApiData<_TrazabilidadReservacion>>> =>
        requestApi({
            method: 'GET',
            target: `api/BolsaTrazabilidad/Reservaciones/Search?${buildSearchQuery(params)}`,
        }),
    searchSolicitudesCompatibilidad: (
        params: _TrazabilidadRequest,
    ): Promise<_ResponseApi<_ResponseApiData<_TrazabilidadSolicitudCompatibilidad>>> =>
        requestApi({
            method: 'GET',
            target: `api/BolsaTrazabilidad/SolicitudesCompatibilidad/Search?${buildSearchQuery(params)}`,
        }),
    searchTransfusiones: (
        params: _TrazabilidadRequest,
    ): Promise<_ResponseApi<_ResponseApiData<_TrazabilidadTransfusion>>> =>
        requestApi({
            method: 'GET',
            target: `api/BolsaTrazabilidad/Transfusiones/Search?${buildSearchQuery(params)}`,
        }),
    searchComponentes: (
        params: _TrazabilidadRequest,
    ): Promise<_ResponseApi<_ResponseApiData<_TrazabilidadComponente>>> =>
        requestApi({
            method: 'GET',
            target: `api/BolsaTrazabilidad/Descartes/Componentes/Search?${buildSearchQuery(params)}`,
        }),
    searchPruebasCruzadasEritrocitos: (
        params: _TrazabilidadRequest,
    ): Promise<_ResponseApi<_ResponseApiData<_TrazabilidadPruebasCruzadasEritrocitos>>> =>
        requestApi({
            method: 'GET',
            target: `api/BolsaTrazabilidad/Laboratorio/PruebasCruzadasEritrocitos/Search?${buildSearchQuery(params)}`,
        }),
    searchGrupoABO: (
        params: _TrazabilidadRequest,
    ): Promise<_ResponseApi<_ResponseApiData<_TrazabilidadGrupoABO>>> =>
        requestApi({
            method: 'GET',
            target: `api/BolsaTrazabilidad/Laboratorio/GrupoABODirectaInversaRh/Search?${buildSearchQuery(params)}`,
        }),
    searchSerologia: (
        params: _TrazabilidadRequest,
    ): Promise<_ResponseApi<_ResponseApiData<_TrazabilidadSerologia>>> =>
        requestApi({
            method: 'GET',
            target: `api/BolsaTrazabilidad/Laboratorio/Serologia/Search?${buildSearchQuery(params)}`,
        }),
    searchBiologiaMolecular: (
        params: _TrazabilidadRequest,
    ): Promise<_ResponseApi<_ResponseApiData<_TrazabilidadBiologiaMolecular>>> =>
        requestApi({
            method: 'GET',
            target: `api/BolsaTrazabilidad/Laboratorio/BiologiaMolecular/Search?${buildSearchQuery(params)}`,
        }),
    searchBiometria: (
        params: _TrazabilidadRequest,
    ): Promise<_ResponseApi<_ResponseApiData<_TrazabilidadBiometria>>> =>
        requestApi({
            method: 'GET',
            target: `api/BolsaTrazabilidad/Laboratorio/Biometria/Search?${buildSearchQuery(params)}`,
        }),
    searchFragmentaciones: (
        params: _TrazabilidadRequest,
    ): Promise<_ResponseApi<_ResponseApiData<_TrazabilidadFragmentacion>>> => {
        return requestApi({
            method: 'GET',
            target: `api/BolsaTrazabilidad/Fragmentaciones/Search?${buildSearchQuery(params)}`,
        });
    },
    getBuscarBolsa: ({
        bolsaClave,
    }: _TrazabilidadRequest): Promise<_ResponseApi<_SearchTrazabilidadBolsaResponse>> =>
        requestApi({
            method: 'GET',
            target: `api/BolsaTrazabilidad/Bolsa/${bolsaClave}/ContextoDonador`,
        }),
};
