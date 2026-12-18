import type { PayloadAction } from '@reduxjs/toolkit';
import type {
    _DonadorBlobCreateOrUpdateBody,
    _DonadorBlobGetByDonadorIdResponse,
} from 'models/dashboard/ingreso/donadorBlobIngreso';
import { apiCall } from 'src/utils/sagaUtils';
import { donadorBlobIngresoRequest } from './donadorBlobIngresoRequest';
import { donadorBlobIngresoActions } from 'store/slices/dashboard/ingreso/donadorBlobIngresoSlice';
import { put, takeLatest } from 'redux-saga/effects';
import { actions } from 'store/slices';
import type { _DonadorBlobCreateOrUpdateResponse } from 'models/dashboard/ingreso/donadorFeatureSet';

function* createOrUpdateDonadorBlob(action: PayloadAction<_DonadorBlobCreateOrUpdateBody>) {
    const response: _ResponseApi<_DonadorBlobCreateOrUpdateResponse> | null = yield* apiCall(
        donadorBlobIngresoRequest.createOrUpdate,
        action.payload,
        {
            errorMessage: 'No actualizo las huellas del donador.',
            errorType: 'warning',
        },
    );
    if (response?.success) {
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Imagen y/o huella agregada correctamente.',
                type: 'success',
            }),
        );
        yield put(
            actions.dashboard.ingreso.donadorBlobIngreso.setDonador({
                dedoFk: action.payload.dedoFk ?? 0,
                ...response.data.donadorFeatureSet,
            }),
        );
        if (action.payload.dedoFk) {
            yield put(
                actions.dashboard.ingreso.donadorBlobIngreso.setDedoFkBD(action.payload.dedoFk),
            );
        }
    }
}

function* getDonadorBlobById(action: PayloadAction<number>) {
    yield put(actions.dashboard.ingreso.donadorBlobIngreso.resetDonadorBlob());

    const response: _ResponseApi<_DonadorBlobGetByDonadorIdResponse> | null = yield* apiCall(
        donadorBlobIngresoRequest.getDonadorBlobById,
        action.payload,
    );
    if (response?.success) {
        yield put(
            actions.dashboard.ingreso.donadorBlobIngreso.setDonadorBlob({
                ...response.data,
                dedoFk: response.data.dedoFk,
                imagen: response.data.imagen
                    ? `data:image/jpeg;base64,${response.data.imagen}`
                    : '',
            }),
        );
        yield put(actions.dashboard.ingreso.donadorBlobIngreso.setDedoFkBD(response.data.dedoFk));
    }
}

export function* watchDonadorBlobIngresoSagas() {
    yield takeLatest(
        donadorBlobIngresoActions.createOrUpdateDonadorBlob.type,
        createOrUpdateDonadorBlob,
    );
    yield takeLatest(donadorBlobIngresoActions.getDonadorBlobById.type, getDonadorBlobById);
}
