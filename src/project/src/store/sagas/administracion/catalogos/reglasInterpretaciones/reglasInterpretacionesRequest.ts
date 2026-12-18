import type { _ReglasInterpretacionesRequest } from 'models/administracion/catalogos/reglasInterpretaciones';
import type { _OrderColumnsRequest } from 'models/administracion/catalogos/baseCatalog';
import { catalogRequestFactory } from '../baseCatalog/catalogRequestFactory';

export const reglasInterpretacionesRequest = catalogRequestFactory<_ReglasInterpretacionesRequest>({
    baseUrl: 'api/ReglaInterpretaciones',
    comboUrl: () => `api/ReglaInterpretaciones/Combo`,
    searchUrl: () => `api/ReglaInterpretaciones/Search`,
});
