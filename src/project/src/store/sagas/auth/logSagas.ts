import { call, put, takeLatest } from 'redux-saga/effects';
import type { PayloadAction } from '@reduxjs/toolkit';

import { authRequest } from './logRequest';
import type { _EmpresaLogin, _RequestLogin, _ResponseApiLogin } from 'models/auth/login';
import { authActions } from 'store/slices/auth';
import { citaAgendaActions } from 'store/slices/citaAgenda';
import { generalActions } from 'store/slices/general';

function* getEmpresaLogin() {
    try {
        const response: _ResponseApi<_EmpresaLogin> = yield call(authRequest.getEmpresaLogin);

        if (response.success) {
            yield put(authActions.log.setEmpresaLogin(response.data));
        }
    } catch (error) {
        console.error('Empresa login error:', error);
    }
}

function* signIn(action: PayloadAction<_RequestLogin>) {
    try {
        const response: _ResponseApi<_ResponseApiLogin> = yield call(
            authRequest.signIn,
            action.payload,
        );

        if (response.success) {
            yield put(authActions.log.setLogin(response.data));
        } else {
            yield put(authActions.log.setLoginLoading(false));
            yield put(
                generalActions.setToast({
                    id: Date.now(),
                    message: response.errors[0].message,
                    type: 'error',
                }),
            );
        }
    } catch (error) {
        yield put(authActions.log.setLoginLoading(false));
        console.error('Sign error:', error);
    }
}

function* signOut() {
    try {
        console.log('Cerrando sesión....');

        yield call(authRequest.singOut);
    } catch (error) {
        console.error('SignOut error:', error);
    }

    yield put(authActions.log.resetSession());
    yield put(citaAgendaActions.clear());
}

export function* watchLogSagas() {
    yield takeLatest(authActions.log.getEmpresaLogin.type, getEmpresaLogin);
    yield takeLatest(authActions.log.signIn.type, signIn);
    yield takeLatest(authActions.log.signOut.type, signOut);
}
