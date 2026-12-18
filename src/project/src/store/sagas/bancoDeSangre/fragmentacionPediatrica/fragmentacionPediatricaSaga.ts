import type { PayloadAction } from '@reduxjs/toolkit';
import { put, select, takeLatest } from 'redux-saga/effects';

import type {
    _DividirFragmentacionPediatrica,
    _FragmentacionPediatricaResponse,
    _RevertirFragmentacionPediatrica,
    _SearchTreeFragmentacionPediatrica,
    _SearchUnidadFRResponse,
} from 'models/bancoDeSangre/fragmentacionPediatrica';
import { actions } from 'store/slices';
import { apiCall } from 'utils/sagaUtils';
import { fragmentacionPediatricaRequest } from './fragmentacionPediatricaRequest';
import type { RootState } from 'store/index';

const _selectedFragmentacion = (state: RootState) =>
    state.bancoDeSangre.fragmentacionPediatrica.selectedFragmentacion;

const warningToast = (message: string) =>
    actions.general.setToast({
        id: Date.now(),
        message,
        type: 'warning',
    });

function* searchUnidadFragmentacionPediatrica({ payload }: PayloadAction<string>) {
    console.log({ payload });

    const response: _ResponseApi<_SearchUnidadFRResponse> | null = yield* apiCall(
        fragmentacionPediatricaRequest.searchUnidadFragmentacionPediatrica,
        payload,
    );

    if (response) {
        yield put(
            actions.bancoDeSangre.fragmentacionPediatrica.setSearchUnidadFragmentacionPediatrica(
                response.data,
            ),
        );
        return;
    }

    yield put(actions.bancoDeSangre.fragmentacionPediatrica.setFragmentacionPediatricaFailed());
}

function* searchTreeFragmentacionPediatrica({
    payload,
}: PayloadAction<_SearchTreeFragmentacionPediatrica>) {
    const response: _ApiSuccess<_FragmentacionPediatricaResponse> | null = yield* apiCall(
        fragmentacionPediatricaRequest.searchTreeFragmentacionPediatrica,
        payload,
    );

    if (response) {
        yield put(
            actions.bancoDeSangre.fragmentacionPediatrica.setTreeFragmentacionPediatrica(
                response.data,
            ),
        );
        return;
    }

    yield put(actions.bancoDeSangre.fragmentacionPediatrica.setFragmentacionPediatricaFailed());
}

function* guardarFragmentacionPediatrica() {
    const {
        selectedFragmentacion,
        pendingDivision,
    }: RootState['bancoDeSangre']['fragmentacionPediatrica'] = yield select(
        (state: RootState) => state.bancoDeSangre.fragmentacionPediatrica,
    );

    if (!selectedFragmentacion || !pendingDivision) {
        yield put(warningToast('Primero divida una fragmentación.'));
        return;
    }

    const response: _ApiSuccess<unknown> | null = yield* apiCall(
        fragmentacionPediatricaRequest.dividirFragmentacionPediatrica,
        selectedFragmentacion,
    );

    if (response) {
        yield put(
            actions.bancoDeSangre.fragmentacionPediatrica.searchTreeFragmentacionPediatrica({
                componenteFk: selectedFragmentacion.componenteFk,
                folioBolsa: selectedFragmentacion.bolsaClave,
            }),
        );
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Fragmentación realizada',
                type: 'success',
            }),
        );
        return;
    }

    yield put(
        actions.bancoDeSangre.fragmentacionPediatrica.setGuardarFragmentacionPediatricaFailed(),
    );
}

function* revertirFragmentacionPediatrica({
    payload,
}: PayloadAction<_RevertirFragmentacionPediatrica>) {
    const selectedFragmentacion: _DividirFragmentacionPediatrica =
        yield select(_selectedFragmentacion);

    const idToastReversion = Date.now();

    yield put(
        actions.general.setToast({
            id: idToastReversion,
            message: 'Aplicando reversión de la fragmentación.',
            type: 'info',
        }),
    );
    const response: _ApiSuccess<unknown> | null = yield* apiCall(
        fragmentacionPediatricaRequest.revertirFragmentacionPediatrica,
        payload,
    );

    if (response) {
        yield put(actions.general.removeToast(idToastReversion));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Reversión aplicada.',
                type: 'success',
            }),
        );
        yield put(
            actions.bancoDeSangre.fragmentacionPediatrica.searchTreeFragmentacionPediatrica({
                componenteFk: selectedFragmentacion.componenteFk,
                folioBolsa: selectedFragmentacion.bolsaClave,
            }),
        );
        return;
    }

    yield put(actions.bancoDeSangre.fragmentacionPediatrica.setFragmentacionPediatricaFailed());
}

export function* watchFragmentacionPediatricaSaga() {
    yield takeLatest(
        actions.bancoDeSangre.fragmentacionPediatrica.searchUnidadFragmentacionPediatrica.type,
        searchUnidadFragmentacionPediatrica,
    );
    yield takeLatest(
        actions.bancoDeSangre.fragmentacionPediatrica.searchTreeFragmentacionPediatrica.type,
        searchTreeFragmentacionPediatrica,
    );
    yield takeLatest(
        actions.bancoDeSangre.fragmentacionPediatrica.guardarFragmentacionPediatrica.type,
        guardarFragmentacionPediatrica,
    );
    yield takeLatest(
        actions.bancoDeSangre.fragmentacionPediatrica.revertirFragmentacionPediatrica.type,
        revertirFragmentacionPediatrica,
    );
}
