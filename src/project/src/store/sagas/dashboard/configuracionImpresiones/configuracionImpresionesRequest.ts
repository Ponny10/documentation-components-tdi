import type { _PrintObject } from 'models/dashboard/configuracionImpresiones';
import { requestLocalApi } from 'src/utils/requestLocalAPI';

export const configuracionImpresionesRequest = {
    getImpresoras: async () => {
        return requestLocalApi({
            method: 'GET',
            target: 'Impresoras',
        });
    },
    getConfiguracionActual: async () => {
        return requestLocalApi({
            method: 'GET',
            target: 'configuracion',
        });
    },
    updateConfiguracion: async (arrConfigToUpdate: { tipo: number; impresora: string }[]) => {
        return requestLocalApi({
            method: 'POST',
            target: 'configuracion',
            data: {
                configuraciones: arrConfigToUpdate,
            },
        });
    },
    imprimir: async (printObject: _PrintObject) => {
        return requestLocalApi({
            method: 'POST',
            target: 'imprimir',
            data: printObject,
        });
    },
};
