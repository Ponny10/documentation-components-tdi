import { call, put, takeLatest } from 'redux-saga/effects';
import type { PayloadAction } from '@reduxjs/toolkit';

import { actions } from 'store/slices';
import type { _ControlAnalisisRequest } from 'models/administracion/catalogos/controlAnalisis';
import { controlAnalisisRequest } from './controlAnalisisRequest';

function* getControlAnalisis({ payload }: PayloadAction<_ControlAnalisisRequest>) {
    try {
        yield put(
            actions.administracion.catalogos.controlAnalisisActions.setControlAnalisisLoading({
                mode: payload.mode,
                data: true,
            }),
        );

        const response: _ResponseApi<{ data: any }> = yield call(
            controlAnalisisRequest.search,
            payload.filters,
        );

        if (response.success) {
            yield put(
                actions.administracion.catalogos.controlAnalisisActions.setControlAnalisis({
                    mode: payload.mode,
                    data: response.data.data,
                }),
            );
        } else {
            yield put(
                actions.administracion.catalogos.controlAnalisisActions.setControlAnalisisLoading({
                    mode: payload.mode,
                    data: false,
                }),
            );
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: response.errors[0].message,
                    type: 'error',
                }),
            );
        }
    } catch (error) {
        yield put(
            actions.administracion.catalogos.controlAnalisisActions.setControlAnalisisLoading({
                mode: payload.mode,
                data: false,
            }),
        );
        console.log('ERROR AL OBTENER ANALISIS DE CONTROL ', error);
    }
}

export function* watchControlAnalisisSagas() {
    yield takeLatest(
        actions.administracion.catalogos.controlAnalisisActions.getControlAnalisis.type,
        getControlAnalisis,
    );
}
