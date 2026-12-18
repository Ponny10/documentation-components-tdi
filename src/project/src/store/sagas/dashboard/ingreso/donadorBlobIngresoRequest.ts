import type {
    _DonadorBlobCreateOrUpdateBody,
    _DonadorBlobGetByDonadorIdResponse,
} from 'models/dashboard/ingreso/donadorBlobIngreso';
import { base64ToBlob } from 'src/utils/converters/base64ToBlob';
import { base64ToFile } from 'src/utils/converters/base64ToFile';
import { requestApi, requestApiFile } from 'src/utils/requestAPI';

export const donadorBlobIngresoRequest = {
    createOrUpdate: async (body: _DonadorBlobCreateOrUpdateBody) => {
        const query = `api/DonadorBlob/CreateOrUpdate`;

        const formData = new FormData();

        if (body.datos && body.datos.length > 0) {
            const blobs = body.datos.map((base64) => base64ToBlob(base64));

            blobs.forEach((blob, index) => {
                formData.append('Datos', blob, `FeatureSet-${index}.bin`);
            });
        }

        if (body.dedoFk) formData.append('DedoFk', body.dedoFk.toString());

        if (body.donadorFotoId) formData.append('DonadorFotoId', body.donadorFotoId.toString());

        if (body.imagen)
            formData.append('Imagen', base64ToFile(body.imagen ?? '', 'donadorFoto.jpeg'));

        formData.append('DonadorFk', body.donadorFk.toString());

        return requestApiFile({
            method: 'POST',
            target: query,
            formData,
        });
    },
    getDonadorBlobById: async (
        id: number,
    ): Promise<_ResponseApi<_DonadorBlobGetByDonadorIdResponse>> => {
        const query = `api/DonadorBlob/${id}`;

        return requestApi({
            method: 'GET',
            target: query,
        });
    },
};
