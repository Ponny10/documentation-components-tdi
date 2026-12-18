import type { _SchemaEstudio } from 'pages/administracion/catalogos/estudio/schemaEstudio';
import { catalogRequestFactory } from '../baseCatalog/catalogRequestFactory';
import { requestApi } from 'src/utils/requestAPI';
import type { _EstudioRequest } from 'models/administracion/catalogos/estudio';

export const estudioRequest = catalogRequestFactory<_SchemaEstudio>({
    baseUrl: 'api/Estudio',
    comboUrl: () => `api/Estudio/Combo/`,
    searchUrl: () => `api/Estudio/Search/`,
}).extend((config) => ({
    createComplete: async (data: _EstudioRequest) =>
        requestApi({
            method: 'POST',
            target: `${config.baseUrl}/create-complete`,
            data,
        }),
}));
