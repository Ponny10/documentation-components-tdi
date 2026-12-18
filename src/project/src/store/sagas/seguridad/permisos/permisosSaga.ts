import type { _MenuItem, _MenuResponse, _Perfiles, _SavePermisos } from 'models/seguridad/permisos';
import { call, put, takeLatest } from 'redux-saga/effects';
import { permisosRequest } from './permisosRequest';
import { actions } from 'store/slices';
import type { PayloadAction } from '@reduxjs/toolkit';

function* getPerfiles() {
    try {
        const response: _ResponseApi<_Perfiles[]> = yield call(permisosRequest.getPerfil);
        if (response.success) {
            yield put(actions.seguridad.permisos.setPerfiles(response.data));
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
        console.log('ERROR AL OBTENER PERFILES ', error);
    }
}

function* getPermisos({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_MenuResponse> = yield call(
            permisosRequest.getPermisos,
            payload,
        );
        if (response.success) {
            yield put(actions.seguridad.permisos.setPermisos(response.data));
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
        console.log('ERROR AL OBTENER PERMISOS ', error);
    }
}

function* savePermisos({ payload }: PayloadAction<_SavePermisos>) {
    try {
        const response: _ResponseApi<_SavePermisos> = yield call(
            permisosRequest.savePermisos,
            payload,
        );
        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Se actualizaron los cambios correctamente',
                    type: 'success',
                }),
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
        console.log('ERROR AL ACTUALIZAR PERMISOS ', error);
    }
}

export function* watchPermisosSagas() {
    yield takeLatest(actions.seguridad.permisos.getPerfiles.type, getPerfiles);
    yield takeLatest(actions.seguridad.permisos.getPermisos.type, getPermisos);
    yield takeLatest(actions.seguridad.permisos.savePermisos.type, savePermisos);
}
