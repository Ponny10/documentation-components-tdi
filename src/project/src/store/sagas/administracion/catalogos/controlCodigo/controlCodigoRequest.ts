import { catalogRequestFactory } from '../baseCatalog/catalogRequestFactory';
import type { _SchemaControlCodigo } from 'pages/controlDeCalidad/controles/schemaControlCodigo';

export const controlCodigoRequest = catalogRequestFactory<_SchemaControlCodigo>({
    baseUrl: 'api/ControlCodigo',
    searchUrl: (id?: number) => `api/ControlCodigo/Search/Control/${id!}`,
});
