import type { _SchemaEstadoCivil } from 'pages/administracion/catalogos/estadosCivil/schemaEstadoCivil';
import { catalogRequestFactoryApiCall } from '../baseCatalog/catalogRequestFactoryApiCall';
import type {
    _EstadoCivilRequest,
    _EstadoCivilResponse,
} from 'models/administracion/catalogos/estadosCivil';

export const estadosCivilRequest = catalogRequestFactoryApiCall<
    _EstadoCivilRequest,
    _EstadoCivilResponse
>({
    baseUrl: 'api/EstadoCivil',
    comboUrl: () => `api/EstadoCivil/Combo`,
    searchUrl: () => `api/EstadoCivil/Search`,
});
