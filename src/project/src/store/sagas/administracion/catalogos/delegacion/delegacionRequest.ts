import type { _OrderColumnsRequest } from 'models/administracion/catalogos/baseCatalog';
import type { _SchemaDelegacion } from 'pages/administracion/catalogos/delegacion/schemaDelegacion';
import { catalogRequestFactoryApiCall } from '../baseCatalog/catalogRequestFactoryApiCall';
import type {
    _DelegacionRequest,
    _DelegacionResponse,
} from 'models/administracion/catalogos/delegaciones';

export const delegacionRequest = catalogRequestFactoryApiCall<
    _DelegacionRequest,
    _DelegacionResponse
>({
    baseUrl: 'api/Delegacion',
    comboUrl: () => `api/Delegacion/Combo`,
    searchUrl: () => `api/Delegacion/Search`,
});
