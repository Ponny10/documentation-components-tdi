import { catalogRequestFactoryApiCall } from '../baseCatalog/catalogRequestFactoryApiCall';
import type {
    _EspecialidadesRequest,
    _EspecialidadesResponse,
} from 'models/administracion/catalogos/especialidades';

export const especialidadesRequest = catalogRequestFactoryApiCall<
    _EspecialidadesRequest,
    _EspecialidadesResponse
>({
    baseUrl: 'api/Especialidad',
    comboUrl: () => `api/Especialidad/Combo`,
    searchUrl: () => `api/Especialidad/Search`,
});
