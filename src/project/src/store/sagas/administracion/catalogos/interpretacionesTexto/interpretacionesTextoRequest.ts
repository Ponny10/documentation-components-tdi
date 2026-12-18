import type { _InterpretacionesTextoRequest } from 'models/administracion/catalogos/interpretacionesTexto';
import type { _OrderColumnsRequest } from 'models/administracion/catalogos/baseCatalog';
import { catalogRequestFactory } from '../baseCatalog/catalogRequestFactory';

export const interpretacionesTextoRequest = catalogRequestFactory<_InterpretacionesTextoRequest>({
    baseUrl: 'api/InterpretacionesTexto',
    comboUrl: () => `api/InterpretacionesTexto/Combo`,
    searchUrl: () => `api/InterpretacionesTexto/Search`,
});
