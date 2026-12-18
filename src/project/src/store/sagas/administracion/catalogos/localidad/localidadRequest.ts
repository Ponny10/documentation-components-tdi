import type { _SchemaLocalidad } from 'pages/administracion/catalogos/localidad/schemaLocalidad';
import type {
    _LocalidadResponse,
    _StateRequestParamsSearch,
} from 'models/administracion/catalogos/localidad';
import { catalogRequestFactoryApiCall } from '../baseCatalog/catalogRequestFactoryApiCall';
import type { _LocalidadRequest } from 'models/dashboard/ingreso/FormIngreso';

export const localidadRequest = catalogRequestFactoryApiCall<_LocalidadRequest, _LocalidadResponse>(
    {
        baseUrl: 'api/Localidad',
        comboUrl: (id?: number) => `api/Localidad/Municipio/${id}`,
        searchUrl: (id?: number) => `api/Localidad/Search/Municipio/${id!}`,
    },
);
