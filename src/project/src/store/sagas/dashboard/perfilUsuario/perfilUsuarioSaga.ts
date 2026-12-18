import { call, put, takeLatest } from 'redux-saga/effects';
import type { PayloadAction } from '@reduxjs/toolkit';

import { actions } from 'store/slices';
import { perfilUsuarioMapper } from './perfilUsuarioMapper';
import { perfilUsuarioRequest } from './perfilUsuarioRequest';
import type { _PerfilUsuarioRequest, _PerfilUsuarioResponse } from 'models/general/perfilUsuario';
import type { _SchemaPerfilUsuario } from 'pages/dashboard/perfilUsuario/schemaPerfilUsuario';

function* getPerfilUsuarioByToken() {
    try {
        const response: _ResponseApi<_PerfilUsuarioResponse> = yield call(
            perfilUsuarioRequest.searchByToken,
        );

        if (response.success) {
            yield put(
                actions.dashboard.perfilUsuario.setUsuarioByToken(
                    perfilUsuarioMapper.fromApi(response.data),
                ),
            );
        } else {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: response.errors[0].message,
                    type: 'error',
                }),
            );
        }
    } catch (error) {
        console.log('ERROR AL OBTENER PERFIL DE USUARIO', error);
    }
}

function* verificarContrasenia({ payload }: PayloadAction<_SchemaPerfilUsuario>) {
    try {
        const response: _ResponseApi<void> = yield call(
            perfilUsuarioRequest.verificarContrasenia,
            payload.contraseñaAnterior,
        );
        if (response.success) {
            yield put(actions.dashboard.perfilUsuario.changePassword(payload));
        } else {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Contraseña actual incorrecta.',
                    type: 'error',
                }),
            );
        }
    } catch {
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Error en el servicio',
                type: 'error',
            }),
        );
    }
}

function* changePassword({ payload }: PayloadAction<_SchemaPerfilUsuario>) {
    try {
        const request: _PerfilUsuarioRequest = {
            contraseñaAnterior: payload.contraseñaAnterior,
            contraseñaNueva: payload.contraseñaNueva,
        };

        const response: _ResponseApi<void> = yield call(
            perfilUsuarioRequest.changePassword,
            request,
        );

        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Contraseña actualizada correctamente.',
                    type: 'success',
                }),
            );
            yield put(actions.dashboard.perfilUsuario.cerrarModal(true));
        } else {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: response.errors[0].message ?? 'Error al cambiar contraseña',
                    type: 'error',
                }),
            );
        }
    } catch (error) {
        console.error('ERROR AL CAMBIAR CONTRASEÑA', error);
    }
}

export function* watchPerfilUsuarioSagas() {
    yield takeLatest(
        actions.dashboard.perfilUsuario.getUsuarioByToken.type,
        getPerfilUsuarioByToken,
    );
    yield takeLatest(
        actions.dashboard.perfilUsuario.verificarContrasenia.type,
        verificarContrasenia,
    );
    yield takeLatest(actions.dashboard.perfilUsuario.changePassword.type, changePassword);
}
