import type { _SchemaControl } from 'pages/controlDeCalidad/controles/schemaControl';
import { catalogRequestFactoryApiCall } from '../baseCatalog/catalogRequestFactoryApiCall';
import type { _ControlRequest, _ControlResponse } from 'models/administracion/catalogos/control';

export const controlRequest = catalogRequestFactoryApiCall<_ControlRequest, _ControlResponse>({
    baseUrl: 'api/Control',
    comboUrl: () => `api/Control/Combo`,
    searchUrl: () => `api/Control/Search`,
});
