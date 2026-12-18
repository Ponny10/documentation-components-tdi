import type { _SchemaTipoUsoTerapeutico } from 'pages/administracion/catalogos/tipousoTerapeutico/schemaTipoUsoTerapeutico';
import { catalogRequestFactoryApiCall } from '../baseCatalog/catalogRequestFactoryApiCall';
import type {
    _TipoUsoTerapeuticoRequest,
    _TipoUsoTerapeuticoResponse,
} from 'models/administracion/catalogos/tipousoterapeutico';

export const tipoUsoTerapeuticoRequest = catalogRequestFactoryApiCall<
    _TipoUsoTerapeuticoRequest,
    _TipoUsoTerapeuticoResponse
>({
    baseUrl: 'api/UsoTerapeutico',
    comboUrl: () => `api/UsoTerapeutico/Combo`,
    searchUrl: () => `api/UsoTerapeutico/Search`,
});
