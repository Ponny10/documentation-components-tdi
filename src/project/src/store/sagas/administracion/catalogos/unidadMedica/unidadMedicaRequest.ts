import type { _SchemaUnidadMedica } from 'pages/administracion/catalogos/unidadMedica/schemaUnidadMedica';
import { catalogRequestFactoryApiCall } from '../baseCatalog/catalogRequestFactoryApiCall';
import type {
    _UnidadMedicaRequest,
    _UnidadMedicaResponse,
} from 'models/administracion/catalogos/unidadMedica';

export const unidadMedicaRequest = catalogRequestFactoryApiCall<
    _UnidadMedicaRequest,
    _UnidadMedicaResponse
>({
    baseUrl: 'api/UnidadMedica',
    comboUrl: () => `api/UnidadMedica/Combo`,
    searchUrl: () => `api/UnidadMedica/Search`,
});
