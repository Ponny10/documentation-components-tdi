import type { _SchemaTurno } from 'pages/administracion/catalogos/turno/schemaTurno';
import { catalogRequestFactoryApiCall } from '../baseCatalog/catalogRequestFactoryApiCall';
import type { _TurnoRequest, _TurnoResponse } from 'models/administracion/catalogos/turno';
import { requestApi } from 'src/utils/requestAPI';

export const turnoRequest = catalogRequestFactoryApiCall<_TurnoRequest, _TurnoResponse>({
    baseUrl: 'api/Turno',
    comboUrl: () => `api/Turno/Combo`,
    searchUrl: () => `api/Turno/Search`,
}).extend(() => ({
    getHorarios: async (turnoId: number): Promise<_ResponseApi<_ItemCatalog[]>> =>
        requestApi({
            method: 'GET',
            target: `api/Turno/Combo/Horarios?turnoFk=${turnoId}`,
        }),
}));
