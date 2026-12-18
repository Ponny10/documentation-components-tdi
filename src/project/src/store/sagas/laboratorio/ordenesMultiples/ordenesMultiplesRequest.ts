import type { _OrderColumnsRequest } from 'models/administracion/catalogos/baseCatalog';
import type { _RequestOrdenesMultiplesEnvios } from 'models/administracion/catalogos/envioOrdenes';
import type { _RequestOrdenesMultiplesResultadosEnvios } from 'models/administracion/catalogos/envioResultados';
import type {
    _ConfirmActionRequest,
    _DevalidateItem,
    _RequestOrdenesMultiples,
    _RequestOrdenesMultiplesByEnvios,
    _UpdateOrdenesMultiplesRequest,
} from 'models/laboratorio/ordenesMultiples';
import { requestApi } from 'src/utils/requestAPI';
import { requestLocalApi } from 'utils/requestLocalAPI';
import type { _ImpresionResponse } from 'models/general/reports';

export const ordenesMultiplesRequest = {
    imprimirEtiquetasCompatibilidadResultado: (
        resultadoId: number,
    ): Promise<_ResponseApi<_ImpresionResponse>> =>
        requestLocalApi({
            method: 'POST',
            target: 'imprimir/etiquetascompatibilidad/resultado',
            data: { resultadoid: resultadoId },
        }),
    getOrdenesMultiples: async (paramsOrdenesMultiples: _RequestOrdenesMultiples) => {
        const queryParams = new URLSearchParams();
        queryParams.append('page', paramsOrdenesMultiples.page.toString());
        queryParams.append('pageSize', paramsOrdenesMultiples.pageSize.toString());
        if (paramsOrdenesMultiples.folio) queryParams.append('Folio', paramsOrdenesMultiples.folio);
        if (paramsOrdenesMultiples.bolsaClave)
            queryParams.append('BolsaClave', paramsOrdenesMultiples.bolsaClave);
        if (paramsOrdenesMultiples.bolsaClaveDesde)
            queryParams.append('BolsaClaveDesde', paramsOrdenesMultiples.bolsaClaveDesde);
        if (paramsOrdenesMultiples.bolsaClaveHasta)
            queryParams.append('BolsaClaveHasta', paramsOrdenesMultiples.bolsaClaveHasta);
        if (paramsOrdenesMultiples.ingreso)
            queryParams.append('Ingreso', paramsOrdenesMultiples.ingreso);
        if (paramsOrdenesMultiples.fechaCreoInicio)
            queryParams.append('FechaCreoInicio', paramsOrdenesMultiples.fechaCreoInicio);
        if (paramsOrdenesMultiples.fechaCreoFin)
            queryParams.append('FechaCreoFin', paramsOrdenesMultiples.fechaCreoFin);
        if (paramsOrdenesMultiples.paciente)
            queryParams.append('Paciente', paramsOrdenesMultiples.paciente);
        if (paramsOrdenesMultiples.unidadMedicaId)
            queryParams.append(
                'UnidadHospitalId',
                paramsOrdenesMultiples.unidadMedicaId.toString(),
            );
        if (paramsOrdenesMultiples.tipoOrdenId)
            queryParams.append('TipoOrdenId', paramsOrdenesMultiples.tipoOrdenId.toString());
        if (paramsOrdenesMultiples.estudioId)
            queryParams.append('EstudioId', paramsOrdenesMultiples.estudioId.toString());
        if (paramsOrdenesMultiples.esExterno)
            queryParams.append('EsExterno', paramsOrdenesMultiples.esExterno.toString());
        if (paramsOrdenesMultiples.enviada)
            queryParams.append('Enviada', paramsOrdenesMultiples.enviada.toString());

        const query = `api/OrdenesMultiples/Search?${queryParams.toString()}`;

        return requestApi({
            method: 'GET',
            target: query,
            isLoading: true,
        });
    },
    updateOrdenesMultiples: async (data: _UpdateOrdenesMultiplesRequest) => {
        return requestApi({
            method: 'POST',
            target: 'api/Resultado/Update/Batch/Ordenes',
            data: {
                ...data,
                Ordenes: data.Ordenes.map((orden) => ({
                    ...orden,
                    OrdenesEstudios: orden.OrdenesEstudios.map(({ ResultadoId, dto }) => ({
                        ResultadoId,
                        dto,
                    })),
                })),
            },
        });
    },
    devalidateOrdenesMultiples: async (data: _ConfirmActionRequest<_DevalidateItem>) => {
        return requestApi({
            method: 'POST',
            target: 'api/Resultado/devalidated',
            data,
        });
    },
    getUmbralCasillaResultado: async () =>
        requestApi({ method: 'GET', target: 'api/UmbralCasillaResultado/Combo' }),
    getVerifiedResult: async (resultado: string, interpretacionesRangoId: string) => {
        const queryParams = new URLSearchParams();
        queryParams.append('resultado', resultado);
        queryParams.append('interpretacionesRangoId', interpretacionesRangoId);

        return requestApi({
            method: 'GET',
            target: `api/OrdenesMultiples/VerifyResults?${queryParams.toString()}`,
        });
    },
    asistirOrden: async (folio: string) => {
        return requestApi({
            method: 'PATCH',
            target: `api/Orden/${folio}/asistir`,
        });
    },
    cancelOrden: async (
        id: number,
        data: { password: string; data: { motivoCancelacion: string | null } },
    ) => {
        return requestApi({
            method: 'PATCH',
            target: `api/Orden/${id}/cancelar`,
            data,
        });
    },
    getPreferences: async (id: number) =>
        requestApi({ method: 'GET', target: `api/VistaColumnaByUsuario/Vista/${id}/Preferences` }),
    updatePreferences: async (data: _OrderColumnsRequest[]) =>
        requestApi({
            method: 'POST',
            target: `api/VistaColumnaByUsuario/Vista/${data[0].vistaId}/Preferences`,
            data,
        }),
    getSearchEnvioDetalles: async (paramsOrdenesMultiples: _RequestOrdenesMultiplesByEnvios) => {
        const queryParams = new URLSearchParams();
        queryParams.append('page', paramsOrdenesMultiples.page.toString());
        queryParams.append('pageSize', paramsOrdenesMultiples.pageSize.toString());

        const typeOfEnvio = {
            queryNameEnvioFk: paramsOrdenesMultiples.queryNameEnvioFk,
            envioUrl:
                paramsOrdenesMultiples.queryNameEnvioFk === 'EnvioOrdenFk'
                    ? 'SearchByOrdenesEnviadas'
                    : 'SearchByResultadosEnviados',
        };

        queryParams.append(typeOfEnvio.queryNameEnvioFk, paramsOrdenesMultiples.envioId.toString());
        return requestApi({
            method: 'GET',
            target: `api/OrdenesMultiples/${typeOfEnvio.envioUrl}?${queryParams.toString()}`,
        });
    },
    getOrdenesMultiplesByCreateOrdenesEnviadas: async (
        paramsOrdenesMultiples: _RequestOrdenesMultiplesEnvios,
    ) => {
        const queryParams = new URLSearchParams();
        queryParams.append('page', paramsOrdenesMultiples.page.toString());
        queryParams.append('pageSize', paramsOrdenesMultiples.pageSize.toString());
        if (paramsOrdenesMultiples.folio) queryParams.append('Folio', paramsOrdenesMultiples.folio);
        if (paramsOrdenesMultiples.fechaCreoInicio)
            queryParams.append('FechaCreoInicio', paramsOrdenesMultiples.fechaCreoInicio);
        if (paramsOrdenesMultiples.fechaCreoFin)
            queryParams.append('FechaCreoFin', paramsOrdenesMultiples.fechaCreoFin);
        if (paramsOrdenesMultiples.paciente)
            queryParams.append('Paciente', paramsOrdenesMultiples.paciente);
        if (paramsOrdenesMultiples.unidadMedicaId)
            queryParams.append(
                'UnidadHospitalId',
                paramsOrdenesMultiples.unidadMedicaId.toString(),
            );
        if (paramsOrdenesMultiples.tipoOrdenId)
            queryParams.append('TipoOrdenId', paramsOrdenesMultiples.tipoOrdenId.toString());
        if (paramsOrdenesMultiples.estudioId)
            queryParams.append('EstudioId', paramsOrdenesMultiples.estudioId.toString());

        const query = `api/OrdenesMultiples/SearchByCreateOrdenesEnviadas?${queryParams.toString()}`;

        return requestApi({
            method: 'GET',
            target: query,
            isLoading: true,
        });
    },
    getOrdenesMultiplesByCreateResultadosEnviados: async (
        paramsOrdenesMultiples: _RequestOrdenesMultiplesResultadosEnvios,
    ) => {
        const queryParams = new URLSearchParams();
        queryParams.append('page', paramsOrdenesMultiples.page.toString());
        queryParams.append('pageSize', paramsOrdenesMultiples.pageSize.toString());
        if (paramsOrdenesMultiples.folio) queryParams.append('Folio', paramsOrdenesMultiples.folio);
        if (paramsOrdenesMultiples.fechaCreoInicio)
            queryParams.append('FechaCreoInicio', paramsOrdenesMultiples.fechaCreoInicio);
        if (paramsOrdenesMultiples.fechaCreoFin)
            queryParams.append('FechaCreoFin', paramsOrdenesMultiples.fechaCreoFin);
        if (paramsOrdenesMultiples.paciente)
            queryParams.append('Paciente', paramsOrdenesMultiples.paciente);
        if (paramsOrdenesMultiples.unidadMedicaId)
            queryParams.append(
                'UnidadHospitalId',
                paramsOrdenesMultiples.unidadMedicaId.toString(),
            );
        if (paramsOrdenesMultiples.tipoOrdenId)
            queryParams.append('TipoOrdenId', paramsOrdenesMultiples.tipoOrdenId.toString());
        if (paramsOrdenesMultiples.estudioId)
            queryParams.append('EstudioId', paramsOrdenesMultiples.estudioId.toString());

        const query = `api/OrdenesMultiples/SearchByCreateResultadosEnviados?${queryParams.toString()}`;

        return requestApi({
            method: 'GET',
            target: query,
            isLoading: true,
        });
    },
};
