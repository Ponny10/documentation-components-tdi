import type { _OrderColumnsRequest } from 'models/administracion/catalogos/baseCatalog';
import type { _SchemaControlMascara } from 'pages/administracion/catalogos/controlMascara/schemaControlMascara';
import { catalogRequestFactoryApiCall } from '../baseCatalog/catalogRequestFactoryApiCall';
import type {
    _ControlMascaraRequest,
    _ControlMascaraResponse,
} from 'models/administracion/catalogos/controlMascara';

export const controlMascaraRequest = catalogRequestFactoryApiCall<
    _ControlMascaraRequest,
    _ControlMascaraResponse
>({
    baseUrl: 'api/ControlMascara',
    comboUrl: () => `api/ControlMascara/Combo`,
    searchUrl: () => `api/ControlMascara/Search`,
});
