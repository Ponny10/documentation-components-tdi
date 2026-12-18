import type { _OrderColumnsRequest } from 'models/administracion/catalogos/baseCatalog';
import type { _UsuarioConfiguracionRequest } from 'models/general/usuarioConfiguracion';
import { requestApi } from 'src/utils/requestAPI';
import { catalogRequestFactory } from 'store/sagas/administracion/catalogos/baseCatalog/catalogRequestFactory';
const baseUrl = 'api/UsuarioConfig';
export const usuarioConfiguracionRequest = {
    getUsuarioConfiguracion: async (paramsBitacora: _RequestParamsSearch) => {
        const queryParams = new URLSearchParams();
        queryParams.append('page', paramsBitacora.page.toString());
        queryParams.append('pageSize', paramsBitacora.pageSize.toString());
        if (paramsBitacora.busqueda) queryParams.append('Busqueda', paramsBitacora.busqueda);

        const query = `${baseUrl}/Search?${queryParams.toString()}`;

        return requestApi({
            method: 'GET',
            target: query,
        });
    },
    updateUserConfig: async (
        data: _UpdateRequestCatalog<_UsuarioConfiguracionRequest>,
    ): Promise<_ResponseApi<_UsuarioConfiguracionRequest>> =>
        requestApi({
            method: 'PATCH',
            target: `${baseUrl}/${data.catalogItemId}`,
            data,
        }),
};
export const genericRequest = catalogRequestFactory<any>({
    baseUrl: `${baseUrl}`,
});
