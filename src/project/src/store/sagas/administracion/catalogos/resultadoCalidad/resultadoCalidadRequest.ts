import type { _ResultadoCalidadRequest } from 'models/administracion/catalogos/resultadoCalidad';
import { catalogRequestFactory } from '../baseCatalog/catalogRequestFactory';
import type { _SchemaResultadoCalidad } from 'pages/controlDeCalidad/controles/schemaResultadoCalidad';

export const resultadoCalidadRequest = catalogRequestFactory<_ResultadoCalidadRequest>({
    baseUrl: 'api/ResultadoCalidad',
    searchUrl: (id?: number) => `api/ResultadoCalidad/Search/Prueba/${id!}`,
});
