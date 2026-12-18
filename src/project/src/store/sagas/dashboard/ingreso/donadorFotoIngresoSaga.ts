import type { PayloadAction } from '@reduxjs/toolkit';
import { donadorFotoIngresoRequest } from './donadorFotoIngresoRequest';
import { apiCall } from 'src/utils/sagaUtils';
import { donadorFotoIngresoActions } from 'store/slices/dashboard/ingreso/donadorFotoIngresoSlice';
import { put, takeLatest } from 'redux-saga/effects';
import type { _DonadorFotoIngresoResponse } from 'models/dashboard/ingreso/donadorFotoIngreso';

function* getDonadorFotoDonadorById(action: PayloadAction<number>) {
    const response: _ResponseApi<_DonadorFotoIngresoResponse> | null = yield* apiCall(
        donadorFotoIngresoRequest.getDonadorFotoDonadorById,
        action.payload,
    );
    if (response) {
        yield put(
            donadorFotoIngresoActions.setImageBase64(
                `data:image/jpeg;base64,${response.data.imagen}`,
            ),
        );
    }
}

export function* watchDonadorFotoIngresoSagas() {
    yield takeLatest(
        donadorFotoIngresoActions.getDonadorFotoDonadorById.type,
        getDonadorFotoDonadorById,
    );
}
