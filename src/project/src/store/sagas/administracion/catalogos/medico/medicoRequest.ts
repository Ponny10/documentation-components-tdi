import type { _SchemaMedico } from 'pages/administracion/catalogos/medico/schemaMedico';
import { catalogRequestFactoryApiCall } from '../baseCatalog/catalogRequestFactoryApiCall';
import type { _MedicoRequest, _MedicoResponse } from 'models/administracion/catalogos/medico';

export const medicoRequest = catalogRequestFactoryApiCall<_MedicoRequest, _MedicoResponse>({
    baseUrl: 'api/Medico',
    comboUrl: () => `api/Medico/Combo`,
    searchUrl: () => `api/Medico/Search`,
});
