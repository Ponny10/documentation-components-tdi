import type {
    _CalendarioRequest,
    _DiaNoLaboral,
    _DiaNoLaboralRequest,
    _DiaNoLaboralUpdateRequest,
    _MaxDonadoresRequest,
} from 'models/laboratorio/calendario';
import { requestApi } from 'src/utils/requestAPI';

export const calendarioRequest = {
    getCalendario: async (calendarioParams: _CalendarioRequest) => {
        const queryParams = new URLSearchParams();

        if (calendarioParams.anio) {
            queryParams.append('Anio', calendarioParams.anio.toString());
        }
        if (calendarioParams.mes) {
            queryParams.append('Mes', calendarioParams.mes.toString());
        }

        const query = `api/Calendario?${queryParams}`;

        return requestApi({
            method: 'GET',
            target: query,
        });
    },
    getLeyendas: async () =>
        requestApi({
            method: 'GET',
            target: 'api/TipoDia/Combo',
        }),
    getLimiteDonadores: async () =>
        requestApi({
            method: 'GET',
            target: 'api/ConfiguracionCalendarioDonador',
        }),
    getDiasNoLaboral: async () =>
        requestApi({
            method: 'GET',
            target: 'api/DiaNoLaboral',
        }),
    getTipoDiasNoLaborales: async () =>
        requestApi({
            method: 'GET',
            target: 'api/TipoDiaNoLaboral/Combo',
        }),
    addDiaNoLaboral: async (diaNoLaboral: _DiaNoLaboralRequest) =>
        requestApi({
            method: 'POST',
            data: diaNoLaboral,
            target: 'api/DiaNoLaboral',
        }),
    updateDiaNoLaboral: async ({ descripcion, id, maxDonadores }: _DiaNoLaboralUpdateRequest) =>
        requestApi({
            method: 'PUT',
            data: {
                descripcion,
                maxDonadores: maxDonadores ?? null,
            },
            target: `api/DiaNoLaboral/${id}`,
        }),
    deleteDiaNoLaboral: async (id: number) =>
        requestApi({
            method: 'DELETE',
            target: `api/DiaNoLaboral/${id}`,
        }),
    updateMaxDonares: async (data: _MaxDonadoresRequest) =>
        requestApi({
            method: 'POST',
            data,
            target: `api/ConfiguracionCalendarioDonador/MaxDonadoresByDias`,
        }),
    // TODO: Quitarlo getTurnos cuando back devuelva el id de turno
    getTurnos: async () =>
        requestApi({
            method: 'GET',
            target: 'api/Turno/Combo',
            isLoading: true,
        }),
};
