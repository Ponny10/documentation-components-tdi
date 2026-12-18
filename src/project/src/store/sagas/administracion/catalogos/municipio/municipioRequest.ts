import type { _SchemaMunicipio } from 'pages/administracion/catalogos/municipio/schemaMunicipio';
import { catalogRequestFactoryApiCall } from '../baseCatalog/catalogRequestFactoryApiCall';
import type {
    _MunicipioRequest,
    _MunicipioResponse,
} from 'models/administracion/catalogos/municipio';

export const municipioRequest = catalogRequestFactoryApiCall<_MunicipioRequest, _MunicipioResponse>(
    {
        baseUrl: 'api/Municipio',
        comboUrl: (id?: number) => `api/Municipio/Combo/Estado/${id}`,
        searchUrl: (id?: number) => `api/Municipio/Search/Estado/${id}`,
    },
);
