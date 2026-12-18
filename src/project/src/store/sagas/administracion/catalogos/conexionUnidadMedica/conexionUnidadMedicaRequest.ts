import type { _SchemaConexionUnidadMedica } from 'pages/administracion/catalogos/conexionUnidadMedica/schemaConexionUnidadMedica';
import { catalogRequestFactoryApiCall } from '../baseCatalog/catalogRequestFactoryApiCall';
import type {
    _ConexionUnidadMedicaRequest,
    _ConexionUnidadMedicaResponse,
} from 'models/administracion/catalogos/conexionUnidadMedica';

export const conexionUnidadMedicaRequest = catalogRequestFactoryApiCall<
    _ConexionUnidadMedicaRequest,
    _ConexionUnidadMedicaResponse
>({
    baseUrl: 'api/ConexionUnidadMedica',
    comboUrl: () => `api/ConexionUnidadMedica/Combo`,
    searchUrl: () => `api/ConexionUnidadMedica/Search`,
});
