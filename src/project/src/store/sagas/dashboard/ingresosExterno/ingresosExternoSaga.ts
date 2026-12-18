import { call, put, takeLatest } from 'redux-saga/effects';
import type { PayloadAction } from '@reduxjs/toolkit';

import type {
    _IngresoExterno,
    _IngresosExternoRequest,
    _IngresosExternoResponse,
} from 'models/dashboard/ingresosExterno';
import { actions } from 'store/slices';
import { ingresosExternoRequest } from './ingresosExternoRequest';

function* getIngresosExternoSaga(action: PayloadAction<_IngresosExternoRequest>) {
    try {
        const response: _ResponseApi<_IngresosExternoResponse> = yield call(
            ingresosExternoRequest.search,
            action.payload,
        );

        if (response.success) {
            yield put(actions.dashboard.ingresosExterno.setIngresosExterno(response.data));
            return;
        }

        yield put(
            actions.general.setToast({
                id: Date.now(),
                message:
                    response.errors?.[0]?.message ??
                    'No fue posible obtener ingresos externos.',
                type: 'error',
            }),
        );
    } catch (error) {
        console.error('Error obteniendo ingresos externos:', error);
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'No fue posible obtener ingresos externos.',
                type: 'error',
            }),
        );
    }
}

function* getIngresoExternoByIdSaga(action: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_IngresoExterno> = yield call(
            ingresosExternoRequest.getById,
            action.payload,
        );

        if (response.success) {
            yield put(actions.dashboard.ingresosExterno.setIngresoExternoSelected(response.data));
            return;
        }

        yield put(actions.dashboard.ingresosExterno.setIngresoExternoSelected(null));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message:
                    response.errors?.[0]?.message ??
                    'No fue posible obtener el ingreso externo.',
                type: 'error',
            }),
        );
    } catch (error) {
        console.error('Error obteniendo ingreso externo:', error);
        yield put(actions.dashboard.ingresosExterno.setIngresoExternoSelected(null));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'No fue posible obtener el ingreso externo.',
                type: 'error',
            }),
        );
    }
}

export function* watchIngresosExternoSagas() {
    yield takeLatest(
        actions.dashboard.ingresosExterno.getIngresosExterno.type,
        getIngresosExternoSaga,
    );
    yield takeLatest(
        actions.dashboard.ingresosExterno.getIngresoExternoById.type,
        getIngresoExternoByIdSaga,
    );
}
