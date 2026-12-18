import type {
    _DonadorFeatureSetResponse,
    _RegisterFingerprintsParams,
} from 'models/dashboard/ingreso/donadorFeatureSet';
import { requestApi } from 'src/utils/requestAPI';

export const donadorFeatureSetRequest = {
    registerFingerPrints: async ({
        validSets,
        idUser,
        selectedFinger,
    }: _RegisterFingerprintsParams): Promise<_ResponseApi<_DonadorFeatureSetResponse>> => {
        const formData = new FormData();

        validSets.forEach((blob, i) => {
            formData.append('Datos', blob, `FeatureSet-${i}.bin`);
        });
        formData.append('Donadorfk', idUser ?? '0');
        formData.append('Dedofk', selectedFinger);

        return requestApi({
            method: 'POST',
            target: 'api/DonadorFeatureSet',
            data: formData,
        });
    },
};
