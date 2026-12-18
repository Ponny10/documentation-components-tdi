import type { _ConfirmActionItem } from 'models/laboratorio/ordenesMultiples';
import { catalogRequestFactory } from '../baseCatalog/catalogRequestFactory';
import type { _SchemaEnvioResultados } from 'pages/administracion/catalogos/envioResultados/schemaEnvioResultados';
import { requestApi } from 'src/utils/requestAPI';

export const envioResultadosRequest = catalogRequestFactory<_SchemaEnvioResultados>({
    baseUrl: 'api/EnvioResultado',
    comboUrl: () => `api/EnvioResultado/Combo`,
    searchUrl: () => `api/EnvioResultado/Search`,
}).extend((config) => ({
    updateOrdenesResultados: (data: { ordensToSend: number[] }) => {
        return requestApi({
            method: 'POST',
            target: `${config.baseUrl}/Update/Orden`,
            data: { ordenesEstudiosId: data.ordensToSend },
        });
    },
}));
