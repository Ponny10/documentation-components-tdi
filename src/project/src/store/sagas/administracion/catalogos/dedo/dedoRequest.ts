import type { _SchemaDedo } from 'pages/administracion/catalogos/dedo/schemaDedo';
import { catalogRequestFactory } from '../baseCatalog/catalogRequestFactory';

export const dedoRequest = catalogRequestFactory<_SchemaDedo>({
    baseUrl: 'api/Dedo',
    comboUrl: () => `api/Dedo/Combo`,
    searchUrl: () => `api/Dedo/Search`,
});
