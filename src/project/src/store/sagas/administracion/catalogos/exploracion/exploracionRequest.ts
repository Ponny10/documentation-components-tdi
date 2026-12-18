import type { _SchemaGrupoRH } from 'pages/administracion/catalogos/grupoRH/schemaGrupoRH';
import type { _SchemaExploracion } from 'pages/administracion/catalogos/exploracion/schemaExploracion';
import { catalogRequestFactoryApiCall } from '../baseCatalog/catalogRequestFactoryApiCall';
import type {
    _ExploracionRequest,
    _ExploracionResponse,
} from 'models/administracion/catalogos/exploracion';

export const exploracionRequest = catalogRequestFactoryApiCall<
    _ExploracionRequest,
    _ExploracionResponse
>({
    baseUrl: 'api/Exploracion',
    comboUrl: () => `api/Exploracion/Combo`,
    searchUrl: () => `api/Exploracion/Search`,
});
