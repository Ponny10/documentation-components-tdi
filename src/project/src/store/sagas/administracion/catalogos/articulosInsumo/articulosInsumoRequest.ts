import { catalogRequestFactory } from '../baseCatalog/catalogRequestFactory';
import type { _SchemaArticulosInsumo } from 'pages/administracion/catalogos/articulosInsumo/schemaArticulosInsumo';

export const articulosInsumoRequest = catalogRequestFactory<_SchemaArticulosInsumo>({
    baseUrl: 'api/ArticulosInsumo',
    comboUrl: () => 'api/ArticulosInsumo/Combo',
    searchUrl: () => 'api/ArticulosInsumo/Search',
});
