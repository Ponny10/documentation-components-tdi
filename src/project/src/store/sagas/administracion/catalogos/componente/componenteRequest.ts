import { requestApi } from 'src/utils/requestAPI';
import type {
    _ComponenteCompatibilidad,
    _RequestCompatibilidad,
} from 'models/administracion/catalogos/componente';
import type { _SchemaComponente } from 'pages/administracion/catalogos/componente/schemaComponente';
import { catalogRequestFactory } from '../baseCatalog/catalogRequestFactory';

export const componenteRequest = catalogRequestFactory<_SchemaComponente>({
    baseUrl: 'api/Componente',
    comboUrl: () => `api/Componente/Combo`,
    searchUrl: () => `api/Componente/Search`,
}).extend(() => ({
    addCompatibilidad: (data: _RequestCompatibilidad) =>
        requestApi<_ComponenteCompatibilidad>({
            method: 'POST',
            target: 'api/ComponentesCompatibilidades',
            data,
            isLoading: false,
        }),
    getCompatibilidades: (componenteFk: number) =>
        requestApi<_ComponenteCompatibilidad[]>({
            method: 'GET',
            target: `api/ComponentesCompatibilidades/Componente/${componenteFk}`,
            isLoading: false,
        }),
    deleteCompatibilidad: (id: number) =>
        requestApi<null>({
            method: 'DELETE',
            target: `api/ComponentesCompatibilidades/${id}`,
            isLoading: false,
        }),
}));
