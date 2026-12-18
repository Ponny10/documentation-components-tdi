import { call, put, takeLatest } from 'redux-saga/effects';
import type { PayloadAction } from '@reduxjs/toolkit';

import { actions } from 'store/slices';
import { configuracionImpresionesRequest } from './configuracionImpresionesRequest';
import type { _PrintObject, ImpresoraConfigItem } from 'models/dashboard/configuracionImpresiones';

function* getImpresoras() {
    try {
        const response: _ResponseApi<{ impresoras: string[] }> = yield call(
            configuracionImpresionesRequest.getImpresoras,
        );

        if (response.success) {
            yield put(
                actions.dashboard.configuracionImpresiones.setImpresoras(response.data.impresoras),
            );
        } else {
            console.error('Error al obtener las impresoras:', response);
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Error al obtener las impresoras',
                    type: 'error',
                }),
            );
            yield put(actions.general.startLoading({}));
        }
    } catch (error) {
        console.error('Error al obtener las impresoras:', error);
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Error al obtener las impresoras',
                type: 'error',
            }),
        );
        yield put(actions.general.stopLoading());
    }
}

function* getConfiguracionActual() {
    try {
        const response: _ResponseApi<ImpresoraConfigItem[]> = yield call(
            configuracionImpresionesRequest.getConfiguracionActual,
        );

        if (response.success) {
            yield put(
                actions.dashboard.configuracionImpresiones.setConfiguracionActual(response.data),
            );
        }
    } catch (error) {
        console.error('Error al obtener la configuración de impresiones:', error);
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Error al obtener la configuración de impresiones',
                type: 'error',
            }),
        );
        yield put(actions.general.stopLoading());
    }
}

function* updateConfiguracion({ payload }: PayloadAction<{ tipo: number; impresora: string }[]>) {
    try {
        const response: _ResponseApi<null> = yield call(
            configuracionImpresionesRequest.updateConfiguracion,
            payload,
        );

        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Configuración de impresiones actualizada correctamente',
                    type: 'success',
                }),
            );
            yield put(actions.dashboard.configuracionImpresiones.setConfiguracionGuardada());
        } else {
            console.error('Error al actualizar la configuración de impresiones:', response);
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Error al actualizar la configuración de impresiones',
                    type: 'error',
                }),
            );
        }
    } catch (error) {
        console.error('Error al actualizar la configuración de impresiones:', error);
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Error al actualizar la configuración de impresiones',
                type: 'error',
            }),
        );
    }
}

function* imprimir({ payload }: PayloadAction<_PrintObject>) {
    try {
        const response: _ResponseApi<null> = yield call(
            configuracionImpresionesRequest.imprimir,
            payload,
        );
        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Impresión realizada correctamente',
                    type: 'success',
                }),
            );
        } else {
            console.error('Error al realizar la impresión:', response);
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Error al realizar la impresión',
                    type: 'error',
                }),
            );
        }
    } catch (error) {
        console.error('Error al realizar la impresión:', error);
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Error al realizar la impresión',
                type: 'error',
            }),
        );
    }
}

export function* watchConfiguracionImpresionesSaga() {
    yield takeLatest(actions.dashboard.configuracionImpresiones.getImpresoras, getImpresoras);
    yield takeLatest(
        actions.dashboard.configuracionImpresiones.getConfiguracionActual,
        getConfiguracionActual,
    );
    yield takeLatest(
        actions.dashboard.configuracionImpresiones.saveConfiguracion,
        updateConfiguracion,
    );
    yield takeLatest(actions.dashboard.configuracionImpresiones.imprimir, imprimir);
}
