import type { _SchemaDonador } from 'pages/administracion/catalogos/donador/schemaDonador';
import type {
    _AltaDonador,
    _CrearDonadorPrivadoV1Request,
    _DonadorResponse,
    _EdicionDonador,
} from 'models/administracion/catalogos/donador';
import { privados } from 'utils/apiEndpoints';
import { requestApi } from 'utils/requestAPI';
import { toApiDate } from 'utils/formatDates/toApiDate';
import { catalogRequestFactoryApiCall } from '../baseCatalog/catalogRequestFactoryApiCall';

const catalogRequest = catalogRequestFactoryApiCall<_SchemaDonador, _DonadorResponse>({
    baseUrl: 'api/Donador',
    comboUrl: () => `api/Donador/Combo`,
    searchUrl: () => `api/Donador/Search`,
});

export const donadorRequest = {
    ...catalogRequest,
    add: (alta: _AltaDonador<_SchemaDonador>) => {
        if (alta.version === 'habitual') return catalogRequest.add(alta.data);

        const { registroCsi, ...campos } = alta.data;
        const data = { ...campos, registradoCsi: registroCsi } satisfies _CrearDonadorPrivadoV1Request;

        return requestApi<_DonadorResponse>({
            ...privados.donador.create[alta.version],
            data,
        });
    },
    update: ({ catalogItemId, version, data }: _EdicionDonador<_SchemaDonador>) => {
        const fechas = {
            fechaNacimiento: toApiDate(data.fechaNacimiento) ?? data.fechaNacimiento,
            fechaDefuncion: toApiDate(data.fechaDefuncion) ?? null,
        };
        if (version === 'habitual') {
            return catalogRequest.update({ ...data, ...fechas, catalogItemId });
        }

        const { registroCsi, ...campos } = data;
        const payload = {
            ...campos,
            ...fechas,
            registradoCsi: registroCsi,
        } satisfies _CrearDonadorPrivadoV1Request;
        const { method, target } = privados.donador.update[version];

        return requestApi<_DonadorResponse>({
            method,
            target: target.replace('{id}', String(catalogItemId)),
            data: payload,
        });
    },
};
