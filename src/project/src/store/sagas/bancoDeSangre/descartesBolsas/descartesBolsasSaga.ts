import { call, put, takeLatest } from 'redux-saga/effects';
import type { PayloadAction } from '@reduxjs/toolkit';

import { actions } from 'store/slices';
import { descartesBolsasRequest } from './descartesBolsasRequest';
import { apiCall } from 'src/utils/sagaUtils';
import type {
    _DescarteBolsa,
    _GuardarDescarteBolsasRequest,
    _DescarteBolsaSearchResponse,
} from 'models/bancoDeSangre/descartesBolsas';

const showToast = (message: string, type: 'error' | 'warning' | 'success' | 'info' = 'error') =>
    actions.general.setToast({
        id: Date.now(),
        message,
        type,
    });

function* getSearchDesacarteBolsas({ payload }: PayloadAction<_RequestParamsSearch>) {
    const response: _ApiSuccess<_DescarteBolsaSearchResponse> | null = yield* apiCall(
        descartesBolsasRequest.search,
        payload,
    );

    if (response) {
        yield put(actions.bancoDeSangre.descartesBolsas.setSearchDesacarteBolsas(response.data));
    }
}

function* getDesarteBolsaId({ payload }: PayloadAction<number>) {
    const response: _ApiSuccess<_DescarteBolsa> | null = yield* apiCall(
        descartesBolsasRequest.getById,
        payload,
    );

    if (response) {
        yield put(actions.bancoDeSangre.descartesBolsas.setDesarteBolsaId(response.data));
    }
}

function* printComprobante({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<null> = yield call(
            descartesBolsasRequest.printComprobante,
            payload,
        );

        if (response.success) {
            yield put(showToast('Comprobante enviado a impresión correctamente.', 'success'));
            return;
        }

        yield put(showToast(response.errors[0].message));
    } catch (error) {
        console.log('ERROR PRINT DESCARTE BOLSAS', error);
    }
}

function* viewComprobante({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<{ url: string }> = yield call(
            descartesBolsasRequest.viewComprobante,
            payload,
        );

        if (response.success) {
            window.open(response.data.url, '_blank', 'noopener,noreferrer');
            return;
        }

        yield put(showToast(response.errors[0].message));
    } catch (error) {
        console.log('ERROR VIEW DESCARTE BOLSAS', error);
    }
}

function* guardDescarteBolsas({ payload }: PayloadAction<_GuardarDescarteBolsasRequest>) {
    try {
        const response: _ResponseApi<unknown> = yield call(
            descartesBolsasRequest.guardDescarteBolsas,
            payload,
        );

        if (response.success) {
            yield put(actions.bancoDeSangre.descartesBolsas.setGuardDescarteBolsasSuccess());
            yield put(showToast('Descarte de bolsas realizado exitosamente.', 'success'));
            return;
        }

        yield put(
            showToast(response.errors?.[0]?.message ?? 'No fue posible guardar el descarte.'),
        );
    } catch (error) {
        console.log('ERROR SAVE DESCARTE BOLSAS', error);
        yield put(showToast('No fue posible guardar el descarte.'));
    }
}

export function* watchDescartesBolsasSaga() {
    yield takeLatest(
        actions.bancoDeSangre.descartesBolsas.getSearchDesacarteBolsas.type,
        getSearchDesacarteBolsas,
    );
    yield takeLatest(
        actions.bancoDeSangre.descartesBolsas.getDesarteBolsaId.type,
        getDesarteBolsaId,
    );
    yield takeLatest(actions.bancoDeSangre.descartesBolsas.printComprobante.type, printComprobante);
    yield takeLatest(actions.bancoDeSangre.descartesBolsas.viewComprobante.type, viewComprobante);
    yield takeLatest(
        actions.bancoDeSangre.descartesBolsas.guardDescarteBolsas.type,
        guardDescarteBolsas,
    );
}
