import type { PayloadAction } from '@reduxjs/toolkit';
import { put, takeLatest } from 'redux-saga/effects';

import type {
    _IrradiacionBusquedaResponse,
    _ProcesarIrradiacionRequest,
} from 'models/bancoDeSangre/irradiacion';
import { apiCall } from 'src/utils/sagaUtils';
import { actions } from 'store/slices';
import { irradiacionRequest } from './irradiacionRequest';

function* buscarUnidad({ payload }: PayloadAction<string>) {
    yield put(actions.bancoDeSangre.irradiacion.limpiarResultado());

    const response: _ApiSuccess<_IrradiacionBusquedaResponse> | null = yield* apiCall(
        irradiacionRequest.buscarUnidad,
        payload,
        { errorMessage: 'No fue posible buscar la unidad.' },
    );

    if (response) {
        yield put(actions.bancoDeSangre.irradiacion.setResultado(response.data));
    }
}

function* procesar({ payload }: PayloadAction<_ProcesarIrradiacionRequest>) {
    const response: _ApiSuccess<null> | null = yield* apiCall(
        irradiacionRequest.procesar,
        payload,
        { errorMessage: 'No fue posible procesar la irradiación.' },
    );

    if (response) {
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Irradiación procesada correctamente.',
                type: 'success',
            }),
        );
    }
}

export function* watchIrradiacionSaga() {
    yield takeLatest(actions.bancoDeSangre.irradiacion.buscarUnidad.type, buscarUnidad);
    yield takeLatest(actions.bancoDeSangre.irradiacion.procesar.type, procesar);
}
