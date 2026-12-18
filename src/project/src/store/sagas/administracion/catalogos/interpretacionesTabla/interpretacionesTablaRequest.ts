import type { _OrderColumnsRequest } from 'models/administracion/catalogos/baseCatalog';
import { catalogRequestFactory } from '../baseCatalog/catalogRequestFactory';
import type { _InterpretacionesTablaFormInput } from 'pages/administracion/catalogos/interpretacionesTabla/schemaInterpretacionesTabla';

export const interpretacionesTablaRequest = catalogRequestFactory<_InterpretacionesTablaFormInput>({
    baseUrl: 'api/InterpretacionesTabla',
    comboUrl: () => `api/InterpretacionesTabla/Combo`,
    searchUrl: () => `api/InterpretacionesTabla/Search`,
});
