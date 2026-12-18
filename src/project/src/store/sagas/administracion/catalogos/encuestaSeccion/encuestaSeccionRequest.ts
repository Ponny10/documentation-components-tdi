import type {
    _EncuestaSeccionRequest,
    _EncuestaSeccionResponse,
} from 'models/administracion/catalogos/encuestaSeccion';
import { catalogRequestFactoryApiCall } from '../baseCatalog/catalogRequestFactoryApiCall';

export const encuestaSeccionRequest = catalogRequestFactoryApiCall<
    _EncuestaSeccionRequest,
    _EncuestaSeccionResponse
>({
    baseUrl: 'api/EncuestaSeccion',
    searchUrl: () => 'api/EncuestaSeccion/Search',
});
