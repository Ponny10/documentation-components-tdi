import { catalogRequestFactoryApiCall } from '../baseCatalog/catalogRequestFactoryApiCall';
import { requestApi } from 'src/utils/requestAPI';
import type {
    _EquipoLISDetalleResponse,
    _EquipoLISRequest,
    _EquipoLISResponse,
    _MantenimientoEquipoLIS,
    _MantenimientoEquipoLISRequest,
} from 'models/administracion/catalogos/equipoLIS';
import type { _SchemaEquipo } from 'pages/administracion/catalogos/equipo/schemaEquipo';

const catalogRequest = catalogRequestFactoryApiCall<
    _EquipoLISRequest,
    _EquipoLISResponse,
    _EquipoLISResponse,
    _ItemCatalog
>({
    baseUrl: 'api/EquipoLIS',
    comboUrl: () => `api/EquipoLIS/Combo/`,
    searchUrl: () => `api/EquipoLIS/Search/`,
});

const toRequest = ({ ManualPdf, ...data }: _SchemaEquipo): _EquipoLISRequest => ({
    ...data,
    ...(ManualPdf ? { ManualPdf } : {}),
});

const toFormData = (data: _EquipoLISRequest) => {
    const formData = new FormData();
    const fields: (keyof _EquipoLISRequest)[] = [
        'ManualPdf',
        'clave',
        'descripcion',
        'noSerie',
        'bitDatos',
        'bitStop',
        'handshaking',
        'parReplace',
        'paridad',
        'puerto',
        'baudRate',
        'activo',
        'correo',
        'telefono',
    ];

    fields.forEach((key) => {
        const value = data[key];
        if (value === undefined || value === null) return;
        const formKey = key === 'noSerie' ? 'NoSerie' : key[0].toUpperCase() + key.slice(1);
        formData.append(formKey, value instanceof File ? value : String(value));
    });
    return formData;
};

export const equipoLISRequest = {
    ...catalogRequest,
    getById: (equipoId: number) =>
        requestApi<_EquipoLISDetalleResponse>({ method: 'GET', target: `api/EquipoLIS/${equipoId}` }),
    getManualPdf: (equipoId: number) =>
        requestApi<Blob>({
            method: 'GET',
            target: `api/EquipoLIS/${equipoId}/manual`,
            responseType: 'blob',
        }),
    deleteManualPdf: (equipoId: number) =>
        requestApi<unknown>({
            method: 'DELETE',
            target: `api/EquipoLIS/${equipoId}/manual`,
        }),
    add: (data: _SchemaEquipo) => {
        for (const [key, value] of toFormData(data).entries()) {
            console.log(key, value);
        }

        return requestApi<_EquipoLISResponse>({
            method: 'POST',
            target: 'api/EquipoLIS/orquestado',
            data: toFormData(data),
        });
    },
    update: (data: _UpdateRequestCatalog<_SchemaEquipo>) => {
        const { catalogItemId, ...formData } = data;
        const request = toRequest(formData);
        return requestApi<_EquipoLISResponse>({
            method: 'PUT',
            target: `api/EquipoLIS/${catalogItemId}/orquestado`,
            data: toFormData(request),
        });
    },
};

const mantenimientoUrl = 'api/MantenimientoEquipoLIS';

export const mantenimientoEquipoLISRequest = {
    search: ({ page, pageSize }: _PageParamsBase) => {
        const params = new URLSearchParams({ page: String(page), pageSize: String(pageSize) });
        return requestApi<_ResponseApiData<_MantenimientoEquipoLIS>>({
            method: 'GET',
            target: `${mantenimientoUrl}/Search?${params}`,
        });
    },
    add: (data: _MantenimientoEquipoLISRequest) =>
        requestApi<_MantenimientoEquipoLIS[]>({
            method: 'POST',
            target: `${mantenimientoUrl}/Create/Batch`,
            data: [data],
        }),
    delete: (mantenimientoEquipoLISId: number) =>
        requestApi<_MantenimientoEquipoLIS[]>({
            method: 'POST',
            target: `${mantenimientoUrl}/Delete/Batch`,
            data: [mantenimientoEquipoLISId],
        }),
};
