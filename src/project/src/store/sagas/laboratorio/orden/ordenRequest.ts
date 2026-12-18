import { requestApi } from 'src/utils/requestAPI';
import { resolveEndpointVersion } from 'utils/apiEndpoints';
import type { _OrdenRequest } from 'models/laboratorio/orden';
import type { _OrderColumnsRequest } from 'models/administracion/catalogos/baseCatalog';
import type { _RequestParamsPaciente } from 'models/dashboard/ingreso/FormIngreso';

export const ordenRequest = {
    getPacientesSearch: async (paramsPaciente: _RequestParamsPaciente) => {
        const enviarFiltrosAfiliacion = resolveEndpointVersion('paciente', 'create') === undefined;
        const queryParams = new URLSearchParams();
        queryParams.append('page', paramsPaciente.page.toString());
        queryParams.append('pageSize', paramsPaciente.pageSize.toString());
        if (paramsPaciente.busqueda) queryParams.append('Busqueda', paramsPaciente.busqueda);
        if (paramsPaciente.clave) queryParams.append('Clave', paramsPaciente.clave);
        if (paramsPaciente.curp) queryParams.append('Curp', paramsPaciente.curp);
        if (paramsPaciente.idSexo) queryParams.append('SexoFk', String(paramsPaciente.idSexo));
        if (enviarFiltrosAfiliacion && paramsPaciente.idee)
            queryParams.append('Idee', paramsPaciente.idee);
        if (paramsPaciente.nombre) queryParams.append('Nombre', paramsPaciente.nombre);
        if (enviarFiltrosAfiliacion && paramsPaciente.nss)
            queryParams.append('Nss', paramsPaciente.nss);

        const target = `api/Paciente/Search/Advanced?${queryParams.toString()}`;

        return requestApi({
            isLoading: true,
            method: 'GET',
            target,
        });
    },
    getOrderColumnsPaciente: async (id: number) =>
        requestApi({
            isLoading: true,
            method: 'GET',
            target: `api/VistaColumnaByUsuario/Vista/${id}/Preferences`,
        }),
    updatePreferencesPaciente: async (data: _OrderColumnsRequest[]) =>
        requestApi({
            method: 'POST',
            target: `api/VistaColumnaByUsuario/Vista/${data[0].vistaId}/Preferences`,
            data,
        }),

    addOrden: async (data: _OrdenRequest) =>
        requestApi({
            method: 'POST',
            target: 'api/Orden',
            data,
            isLoading: true,
        }),
};
