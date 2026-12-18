import type {
    _DonadorFotoIngresoRequest,
    _DonadorFotoIngresoResponse,
} from 'models/dashboard/ingreso/donadorFotoIngreso';
import { requestApi, requestApiFile } from 'utils/requestAPI';

export const donadorFotoIngresoRequest = {
    addDonadorFoto: async (
        params: _DonadorFotoIngresoRequest,
    ): Promise<_ResponseApi<_DonadorFotoIngresoResponse>> => {
        const formData = new FormData();

        formData.append('DonadorFk', params.DonadorFk.toString());
        formData.append('Imagen', params.Imagen);

        const query = `api/DonadorFoto`;

        return requestApiFile({
            method: 'POST',
            target: query,
            formData,
        });
    },
    getDonadorFotoDonadorById: async (
        donadorId: number,
    ): Promise<_ResponseApi<_DonadorFotoIngresoResponse>> => {
        const query = `api/DonadorFoto/donador/${donadorId}`;
        return requestApi({
            method: 'GET',
            target: query,
        });
    },
};
