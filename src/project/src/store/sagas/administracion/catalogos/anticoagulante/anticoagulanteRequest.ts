import type {
    _AnticoagulanteRequest,
    _AnticoagulanteResponse,
} from 'models/administracion/catalogos/anticoagulante';
import type { _OrderColumnsRequest } from 'models/administracion/catalogos/baseCatalog';
import type { _SchemaAnticoagulante } from 'pages/administracion/catalogos/anticoagulante/schemaAnticoagulante';
import { catalogRequestFactoryApiCall } from '../baseCatalog/catalogRequestFactoryApiCall';

export const anticoagulanteRequest = catalogRequestFactoryApiCall<
    _AnticoagulanteRequest,
    _AnticoagulanteResponse
>({
    baseUrl: 'api/Anticoagulante',
    comboUrl: () => `api/Anticoagulante/Combo`,
    searchUrl: () => `api/Anticoagulante/Search`,
});
