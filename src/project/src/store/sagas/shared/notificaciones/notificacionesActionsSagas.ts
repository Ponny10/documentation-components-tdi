import { put, takeLatest } from 'redux-saga/effects';

import { actions } from 'store/slices';
import { notificacionesRequest } from './notificacionesRequest';
import { apiCall } from 'src/utils/sagaUtils';
import type {
    _NotificacionLeerResponse,
    _NotificacionLeerTodasResponse,
    _NotificacionLog,
} from 'models/general/notificacion';
import type { PayloadAction } from '@reduxjs/toolkit';

function* leerTodas() {
    const response: _ResponseApi<_NotificacionLeerTodasResponse> | null = yield* apiCall(
        notificacionesRequest.leerTodas,
    );

    if (response) {
        yield put(actions.notificacion.setTodasComoLeidas());
    } else {
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'No se pudo marcar las notificaciones como leídas',
                type: 'error',
            }),
        );
    }
}

function* leerNotificacion({ payload }: PayloadAction<number>) {
    const response: _ResponseApi<_NotificacionLeerResponse> | null = yield* apiCall(
        notificacionesRequest.leerNotificacion,
        payload,
    );

    if (response) {
        yield put(actions.notificacion.setNotificacionComoLeida(response.data.notificacionLogId));
    }
}

function* misNotificaciones() {
    const response: _ResponseApi<_NotificacionLog[]> | null = yield* apiCall(
        notificacionesRequest.misNotificaciones,
    );
    if (response) {
        yield put(actions.notificacion.setNotificaciones(response.data));
    }
}

export function* watchNotificacionesActionSagas() {
    yield takeLatest(actions.notificacion.solicitarLeerTodas.type, leerTodas);
    yield takeLatest(actions.notificacion.marcarComoLeida.type, leerNotificacion);
    yield takeLatest(actions.notificacion.getNotificaciones.type, misNotificaciones);
}
