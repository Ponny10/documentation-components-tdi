import type { _SchemaEquipoLISAnalito } from 'pages/administracion/catalogos/equipoLISAnalito/schemaEquipoLISAnalito';
import { catalogRequestFactoryApiCall } from '../baseCatalog/catalogRequestFactoryApiCall';
import type {
    _EquipoLISAnalitoRequest,
    _EquipoLISAnalitoResponse,
} from 'models/administracion/catalogos/equipoLISAnalito';

export const equipoLISAnalitoRequest = catalogRequestFactoryApiCall<
    _EquipoLISAnalitoRequest,
    _EquipoLISAnalitoResponse
>({
    baseUrl: 'api/EquipoLISAnalito',
    comboUrl: () => `api/EquipoLISAnalito/Combo`,
    searchUrl: () => `api/EquipoLISAnalito/Search`,
});
