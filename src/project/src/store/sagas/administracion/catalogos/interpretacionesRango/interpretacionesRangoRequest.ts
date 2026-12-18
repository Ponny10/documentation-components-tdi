import type { _InterpretacionesRangoRequest } from 'models/administracion/catalogos/interpretacionesRango';
import type { _OrderColumnsRequest } from 'models/administracion/catalogos/baseCatalog';
import { catalogRequestFactory } from '../baseCatalog/catalogRequestFactory';

export const interpretacionesRangoRequest = catalogRequestFactory<_InterpretacionesRangoRequest>({
    baseUrl: 'api/InterpretacionesRango',
    comboUrl: () => `api/InterpretacionesRango/Combo`,
    searchUrl: () => `api/InterpretacionesRango/Search`,
});
