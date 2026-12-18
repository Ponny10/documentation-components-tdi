import { requestApi } from 'src/utils/requestAPI';
import { catalogRequestFactory } from '../baseCatalog/catalogRequestFactory';
import type { _SchemaEnvioOrdenes } from 'pages/administracion/catalogos/envioOrdenes/schemaEnvioOrdenes';
import type { _CreateAndSendOrdenResponse } from 'models/administracion/catalogos/envioOrdenes';

const base = catalogRequestFactory<_SchemaEnvioOrdenes>({
    baseUrl: 'api/EnvioOrden',
    comboUrl: () => `api/EnvioOrden/Combo`,
    searchUrl: () => `api/EnvioOrden/Search`,
});

export const envioOrdenesRequest = {
    ...base,
    createAndSendOrden: async ({
        unidadMedicaId,
        detalles,
    }: {
        unidadMedicaId: number;
        detalles: { ordenFk: number }[];
    }): Promise<_ResponseApi<_CreateAndSendOrdenResponse>> => {
        const queryParams = new URLSearchParams();
        queryParams.append('UnidadMedicaDestinoFk', unidadMedicaId.toString());

        return requestApi<_CreateAndSendOrdenResponse>({
            target: `api/EnvioOrden/External/CreateAndSend?${queryParams.toString()}`,
            method: 'POST',
            data: { detalles },
        });
    },
};
