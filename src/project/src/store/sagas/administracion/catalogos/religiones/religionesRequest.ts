import type { _SchemaReligion } from 'pages/administracion/catalogos/religiones/schemaReligiones';
import { catalogRequestFactoryApiCall } from '../baseCatalog/catalogRequestFactoryApiCall';
import type {
    _ReligionRequest,
    _ReligionResponse,
} from 'models/administracion/catalogos/religiones';

export const religionesRequest = catalogRequestFactoryApiCall<_ReligionRequest, _ReligionResponse>({
    baseUrl: 'api/Religion',
    comboUrl: () => `api/Religion/Combo`,
    searchUrl: () => `api/Religion/Search`,
});
