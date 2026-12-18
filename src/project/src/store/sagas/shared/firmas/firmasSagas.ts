import { call, put, takeLatest } from 'redux-saga/effects';
import { base64ToBlob } from 'src/utils/converters/base64ToBlob';
import { actions } from 'store/slices';
import { firmasRequest } from './firmasRequest';
import type { PayloadAction } from '@reduxjs/toolkit';
import type {
    _FirmasQueryPayload,
    _FirmasResponse,
    _GuardarFirmasPayload,
    _GuardarFirmasRequest,
} from 'models/general/firmas';
import { apiCall } from 'src/utils/sagaUtils';

function* getFirmas({ payload }: PayloadAction<_FirmasQueryPayload>) {
    try {
        const response: _ResponseApi<_FirmasResponse[]> = yield apiCall(
            firmasRequest.getFirmas,
            payload,
        );

        if (response.success) {
            yield put(actions.firmas.setFirmas(response.data));
        } else {
            yield put(
                actions.firmas.setFirmasError(
                    response.errors[0]?.message || 'No fue posible validar las firmas existentes.',
                ),
            );
        }
    } catch {
        yield put(actions.firmas.setFirmasError('No fue posible validar las firmas existentes.'));
    }
}

function* getFirmasExistentes({ payload }: PayloadAction<_FirmasQueryPayload>) {
    try {
        const response: _ResponseApi<_FirmasResponse> = yield apiCall(
            firmasRequest.getFirmasExistentes,
            payload,
        );

        if (response.success) {
            yield put(actions.firmas.setFirmasExistentes(response.data));
        } else {
            yield put(
                actions.firmas.setFirmasError(
                    response.errors[0]?.message || 'No fue posible validar las firmas existentes.',
                ),
            );
        }
    } catch {
        yield put(actions.firmas.setFirmasError('No fue posible validar las firmas existentes.'));
    }
}

function* guardarFirmas({ payload }: PayloadAction<_GuardarFirmasPayload>) {
    const fechaFirma = new Date().toISOString();
    const firmas: _GuardarFirmasRequest = {};

    if (payload.firmasState.localFirmas.donador) {
        firmas.donador = {
            Activa: true,
            Archivo: base64ToBlob(payload.firmasState.localFirmas.donador, 'image/jpg'),
            FechaFirma: fechaFirma,
            IngresoFk: payload.ingresoFk,
        };
    }

    if (payload.firmasState.localFirmas.medico) {
        firmas.medico = {
            Activa: true,
            Archivo: base64ToBlob(payload.firmasState.localFirmas.medico, 'image/jpg'),
            FechaFirma: fechaFirma,
            IngresoFk: payload.ingresoFk,
        };
    }

    if (!firmas.donador && !firmas.medico) return;

    try {
        const response: _ResponseApi<unknown[]> = yield call(
            firmasRequest.guardarFirmas,
            firmas,
            payload.tipo,
        );

        if (response.success) {
            yield put(actions.firmas.resetFirmas());
            yield put(
                actions.firmas.getFirmas({ ingresoFk: payload.ingresoFk, tipo: payload.tipo }),
            );
        }

        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: response.success
                    ? 'Firmas guardadas.'
                    : response.errors[0]?.message || 'No fue posible guardar las firmas.',
                type: response.success ? 'success' : 'error',
            }),
        );
    } catch {
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'No fue posible guardar las firmas.',
                type: 'error',
            }),
        );
    }
}

export function* watchFirmasSagas() {
    yield takeLatest(actions.firmas.getFirmas.type, getFirmas);
    yield takeLatest(actions.firmas.getFirmasExistentes.type, getFirmasExistentes);
    yield takeLatest(actions.firmas.guardarFirmas.type, guardarFirmas);
}
