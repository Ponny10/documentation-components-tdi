import { catalogRequestFactoryApiCall } from '../baseCatalog/catalogRequestFactoryApiCall';
import type {
    _ActualizarPacientePrivadoV1Request,
    _AltaPaciente,
    _CrearPacientePrivadoV1Request,
    _EdicionPaciente,
    _PacientePrivadoV1Response,
    _PacienteResponse,
} from 'models/administracion/catalogos/paciente';
import type { _SchemaPaciente } from 'pages/administracion/catalogos/paciente/schemaPaciente';
import { privados } from 'utils/apiEndpoints';
import { requestApi } from 'utils/requestAPI';

const catalogRequest = catalogRequestFactoryApiCall<_SchemaPaciente, _PacienteResponse>({
    baseUrl: 'api/Paciente',
    comboUrl: () => `api/Paciente/Combo`,
    searchUrl: () => `api/Paciente/Search`,
});

export const pacienteRequest = {
    ...catalogRequest,
    add: (alta: _AltaPaciente<_SchemaPaciente>): Promise<_ResponseApi<_PacienteResponse>> => {
        if (alta.version === 'habitual') return catalogRequest.add(alta.data);

        const { grupoRhFk, fechaDefuncion, ...campos } = alta.data;
        const data = {
            ...campos,
            grupoRhfk: grupoRhFk,
            fechaDefuncion: fechaDefuncion ?? null,
        } satisfies _CrearPacientePrivadoV1Request;

        return requestApi<_PacientePrivadoV1Response>({
            ...privados.paciente.create[alta.version],
            data,
        });
    },
    update: (edicion: _EdicionPaciente<_SchemaPaciente>): Promise<_ResponseApi<_PacienteResponse>> => {
        const { catalogItemId, version } = edicion;
        if (version === 'habitual') return catalogRequest.update({ ...edicion.data, catalogItemId });

        const { grupoRhFk, fechaDefuncion, ...campos } = edicion.data;
        const data = {
            ...campos,
            grupoRhfk: grupoRhFk,
            fechaDefuncion: fechaDefuncion || null,
        } satisfies _ActualizarPacientePrivadoV1Request;
        const { method, target } = privados.paciente.update[version];

        return requestApi<_PacientePrivadoV1Response>({
            method,
            target: target.replace('{id}', String(catalogItemId)),
            data,
        });
    },
};
