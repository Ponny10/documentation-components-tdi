import { requestApi } from 'utils/requestAPI';
import { privados, resolveEndpointVersion } from 'utils/apiEndpoints';
import { requestLocalApi } from 'src/utils/requestLocalAPI';
import type {
    _Donador,
    _IngresoRequest,
    _IngresoSaveResponse,
    _Paciente,
    _RequestParamsDonador,
    _RequestParamsPaciente,
    _ResponseIngreso,
} from 'models/dashboard/ingreso/FormIngreso';
import type { _BolsaDashboard } from 'models/dashboard/ingreso';
import type { _FenotipoAnticuerpo } from 'models/dashboard/ingreso/fenotipoAnticuerpo';
import type { _FirmaRequest } from 'models/general/firmas';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import type {
    _ReprintLabelsDonadorRequest,
    _ReprintLabelsIngresoRequest,
} from 'models/general/reports';
import type { _RequestIngreso, _ResponseApiIngresoApi } from 'models/dashboard/ingreso';

export const ingresoRequest = {
    getIngresos: async (params: _RequestIngreso): Promise<_ResponseApi<_ResponseApiIngresoApi>> => {
        const queryParams = new URLSearchParams();
        const page = Math.max(params.page || 1, 1);

        queryParams.append('page', page.toString());
        queryParams.append('pageSize', params.pageSize.toString());
        if (params.fechaInicio) queryParams.append('fechainicio', params.fechaInicio.slice(0, 10));
        if (params.fechaFin) queryParams.append('fechafinal', params.fechaFin.slice(0, 10));
        if (params.search) queryParams.append('busqueda', params.search);
        if (params.rh) queryParams.append('rh', params.rh);
        if (params.abo) queryParams.append('abo', params.abo);

        const query = `api/IngresoDashboard/Search?${queryParams.toString()}`;

        return requestApi<_ResponseApiIngresoApi>({
            method: 'GET',
            target: query,
        });
    },
    getIngresoById: async (idIngreso: number) =>
        requestApi<_ResponseIngreso>({
            method: 'GET',
            target: `api/Ingreso/details/${idIngreso}`,
        }),
    generarBolsa: async (idIngreso: number) =>
        requestApi({
            method: 'POST',
            target: `api/IngresoDashboard/${idIngreso}/GenerarBolsa`,
        }),
    cancelarIngreso: async (idIngreso: number, motivo: string) =>
        requestApi({
            method: 'PATCH',
            target: `api/IngresoDashboard/${idIngreso}/Cancelar`,
            data: { motivoCancelacion: motivo },
        }),
    cerrarEventoDonacion: async (idIngreso: number) =>
        requestApi({
            method: 'POST',
            target: `api/IngresoDashboard/${idIngreso}/CerrarEventoDonacion`,
        }),
    getFenotipoAnticuerpo: async (idIngreso: number) =>
        requestApi<_FenotipoAnticuerpo>({
            method: 'GET',
            target: `api/FenotipoAnticuerpo/Ingreso/${idIngreso}`,
        }),
    updateFenotipoAnticuerpo: async (idIngreso: number, data: _FenotipoAnticuerpo) =>
        requestApi<_FenotipoAnticuerpo>({
            method: 'PUT',
            target: `api/FenotipoAnticuerpo/Ingreso/${idIngreso}`,
            data,
        }),
    getBolsaById: async (idBolsa: number) =>
        requestApi<_BolsaDashboard>({
            method: 'GET',
            target: `api/Bolsa/${idBolsa}`,
        }),
    updateBolsaById: async (idBolsa: number, data: Partial<_BolsaDashboard>) =>
        requestApi<_BolsaDashboard>({
            method: 'PUT',
            target: `api/Bolsa/${idBolsa}`,
            data,
        }),
    setIngreso: async (data: _IngresoRequest): Promise<_ResponseApi<_IngresoSaveResponse>> => {
        const ingresoId = data.ingreso.ingresoId;
        const operacion = ingresoId ? 'update' : 'create';
        const version = resolveEndpointVersion('ingresoCreation', operacion);
        if (version) {
            const { method, target } = privados.ingresoCreation[operacion][version];
            return requestApi<_IngresoSaveResponse>({
                method,
                target: ingresoId ? target.replace('{id}', String(ingresoId)) : target,
                data,
            });
        }

        return requestApi<_IngresoSaveResponse>({
            method: ingresoId ? 'PUT' : 'POST',
            target: ingresoId ? `api/IngresoCreation/${ingresoId}` : 'api/IngresoCreation',
            data,
        });
    },
    canEditIngreso: async (): Promise<_ResponseApi<{ canEdit: boolean }>> =>
        requestApi<{ canEdit: boolean }>({
            method: 'GET',
            target: 'api/IngresoCreation/CanEdit',
        }),
    getPreferences: async (id: number) =>
        requestApi({
            method: 'GET',
            target: `api/VistaColumnaByUsuario/Vista/${id}/Preferences`,
        }),
    getValidateDonador: async (idDonador: number) =>
        requestApi({
            method: 'GET',
            target: `api/DonadorIngreso/Logic/${idDonador}`,
        }),
    getSearchDonador: async (
        paramsDonador: _RequestParamsDonador,
    ): Promise<_ResponseApi<_ResponseApiData<_Donador[]>>> => {
        const queryParams = new URLSearchParams();
        queryParams.append('page', String(paramsDonador.page));
        queryParams.append('pageSize', String(paramsDonador.pageSize));
        if (paramsDonador.nss) queryParams.append('NSS', paramsDonador.nss);
        if (paramsDonador.agregadoMedico)
            queryParams.append('agregado', paramsDonador.agregadoMedico);
        if (paramsDonador.idee) queryParams.append('IDEE', paramsDonador.idee);
        if (paramsDonador.tipoDerechoHabiente)
            queryParams.append('TipoDerechoHabiente', String(paramsDonador.tipoDerechoHabiente));
        if (paramsDonador.nombre) queryParams.append('Nombre', paramsDonador.nombre);
        if (paramsDonador.apellidoPaterno)
            queryParams.append('ApPaterno', paramsDonador.apellidoPaterno);
        if (paramsDonador.apellidoMaterno)
            queryParams.append('ApMaterno', paramsDonador.apellidoMaterno);
        const query = `api/DonadorIngreso/Search?${queryParams.toString()}`;

        return requestApi<_ResponseApiData<_Donador[]>>({
            method: 'GET',
            target: query,
        });
    },
    getSearchDonadorSimilar: async (
        paramsDonador: _RequestParamsDonador,
    ): Promise<_ResponseApi<_ResponseApiData<_Donador[]>>> => {
        const queryParams = new URLSearchParams();
        queryParams.append('page', String(paramsDonador.page));
        queryParams.append('pageSize', String(paramsDonador.pageSize));
        if (paramsDonador.nombre) queryParams.append('Nombre', paramsDonador.nombre);
        if (paramsDonador.apellidoPaterno)
            queryParams.append('ApPaterno', paramsDonador.apellidoPaterno);
        if (paramsDonador.apellidoMaterno)
            queryParams.append('ApMaterno', paramsDonador.apellidoMaterno);
        const query = `api/DonadorIngreso/Search/Similar?${queryParams.toString()}`;

        return requestApi<_ResponseApiData<_Donador[]>>({
            method: 'GET',
            target: query,
        });
    },
    getSearchPaciente: async (
        paramsPaciente: _RequestParamsPaciente,
    ): Promise<_ResponseApi<_Paciente>> => {
        const queryParams = new URLSearchParams();
        queryParams.append('page', String(paramsPaciente.page));
        queryParams.append('pageSize', String(paramsPaciente.pageSize));
        if (paramsPaciente.nss) queryParams.append('NSS', paramsPaciente.nss);
        if (paramsPaciente.agregadoMedico)
            queryParams.append('agregado', paramsPaciente.agregadoMedico);
        if (paramsPaciente.idee) queryParams.append('IDEE', paramsPaciente.idee);
        if (paramsPaciente.tipoPaciente)
            queryParams.append('TipoDerechoHabiente', String(paramsPaciente.tipoPaciente));
        if (paramsPaciente.nombre) queryParams.append('Nombre', paramsPaciente.nombre);
        if (paramsPaciente.apellidoPaterno)
            queryParams.append('ApPaterno', paramsPaciente.apellidoPaterno);
        if (paramsPaciente.apellidoMaterno)
            queryParams.append('ApMaterno', paramsPaciente.apellidoMaterno);
        const query = `api/PacienteIngreso/Search?${queryParams.toString()}`;

        return requestApi<_Paciente>({
            method: 'GET',
            target: query,
        });
    },
    getSearchPacienteSimilar: async (
        paramsPaciente: _RequestParamsPaciente,
    ): Promise<_ResponseApi<_Paciente>> => {
        const queryParams = new URLSearchParams();
        queryParams.append('page', String(paramsPaciente.page));
        queryParams.append('pageSize', String(paramsPaciente.pageSize));
        if (paramsPaciente.nombre) queryParams.append('Nombre', paramsPaciente.nombre);
        if (paramsPaciente.apellidoPaterno)
            queryParams.append('ApPaterno', paramsPaciente.apellidoPaterno);
        if (paramsPaciente.apellidoMaterno)
            queryParams.append('ApMaterno', paramsPaciente.apellidoMaterno);
        const query = `api/PacienteIngreso/Search/Similar?${queryParams.toString()}`;

        return requestApi<_Paciente>({
            method: 'GET',
            target: query,
        });
    },
    updatePreferences: async (data: _OrderColumnsRequest[]) =>
        requestApi({
            method: 'POST',
            target: `api/VistaColumnaByUsuario/Vista/${data[0].vistaId}/Preferences`,
            data,
        }),
    getReportsAvailables: async () =>
        requestLocalApi({
            method: 'GET',
            target: 'imprimir/etiquetasingreso/listar',
        }),
    reprintLabelsIngreso: async (data: _ReprintLabelsIngresoRequest) =>
        requestLocalApi({
            data,
            method: 'POST',
            target: 'imprimir/etiquetasingreso/reimprimir',
        }),
    getDonadorReportsAvailables: async (idBolsa: number) =>
        requestLocalApi({
            method: 'GET',
            target: `imprimir/etiquetasdonador/listar/${idBolsa}`,
        }),
    reprintLabelsDonador: async (data: _ReprintLabelsDonadorRequest) =>
        requestLocalApi({
            data: {
                bolsaid: data.idBolsa,
                reportes: data.reportes,
            },
            method: 'POST',
            target: 'imprimir/etiquetasdonador/reimprimir',
            textLoading: 'Imprimiendo etiquetas de donador en segundo plano...',
        }),
};
