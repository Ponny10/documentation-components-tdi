import type { _SchemaParentesco } from 'pages/administracion/catalogos/parentescos/schemaParentesco';
import { catalogRequestFactoryApiCall } from '../baseCatalog/catalogRequestFactoryApiCall';
import type {
    _ParentescoRequest,
    _ParentescoResponse,
} from 'models/administracion/catalogos/parentesco';

export const parentescoRequest = catalogRequestFactoryApiCall<
    _ParentescoRequest,
    _ParentescoResponse
>({
    baseUrl: 'api/Parentesco',
    comboUrl: () => `api/Parentesco/Combo`,
    searchUrl: () => `api/Parentesco/Search`,
});
