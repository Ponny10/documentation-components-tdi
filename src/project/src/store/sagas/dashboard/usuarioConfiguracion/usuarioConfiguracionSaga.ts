import { call, put, select, takeLatest } from 'redux-saga/effects';
import type { PayloadAction } from '@reduxjs/toolkit';

import { actions } from 'store/slices';
import type { RootState } from 'store/index';
import { genericRequest, usuarioConfiguracionRequest } from './usuarioConfiguracionRequest';
import { usuarioConfiguracionMapper } from './usuarioConfiguracionMapper';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import type { _PerfilUsuarioResponse } from 'models/general/perfilUsuario';
import type { _SchemaUsuarioConfiguracion } from 'pages/dashboard/usuarioConfiguracion/schemaUsuarioConfiguracion';

const pagination = (state: RootState) => state.dashboard.usuarioConfiguracion.response.data.info;

function* getPreferences({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            genericRequest.getPreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.dashboard.usuarioConfiguracion.setOrderColumns(
                    usuarioConfiguracionMapper.fromApiOrderColumns(response.data),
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
        console.log('ERROR ORDERCOLUMNS ANTICOAGULANTE ', error);
    }
}

function* getSearchUsuarioConfiguracion({ payload }: PayloadAction<_RequestParamsSearch>) {
    try {
        const response: _ResponseApi<_ResponseApiData<_PerfilUsuarioResponse>> = yield call(
            usuarioConfiguracionRequest.getUsuarioConfiguracion,
            { ...payload },
        );
        if (response.success) {
            yield put(
                actions.dashboard.usuarioConfiguracion.getOrderColumns(
                    response.data.metadata.vista.id,
                ),
            );
            yield put(
                actions.dashboard.usuarioConfiguracion.setSearchUsuarioConfiguracion(
                    usuarioConfiguracionMapper.fromApi(response.data),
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
        console.log('ERROR EN SEARCH USUARIO CONFIGURACION ', error);
    }
}

function* updateUsuario({
    payload,
}: PayloadAction<_UpdateRequestCatalog<_SchemaUsuarioConfiguracion>>) {
    try {
        const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
        const response: _ResponseApi<_SchemaUsuarioConfiguracion> = yield call(
            usuarioConfiguracionRequest.updateUserConfig,
            {
                catalogItemId: payload.catalogItemId,
                ...usuarioConfiguracionMapper.toApi(payload),
            },
        );
        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Usuario actualizado correctamente.',
                    type: 'success',
                }),
            );
            yield put(
                actions.dashboard.usuarioConfiguracion.getSearchUsuarioConfiguracion({
                    busqueda: '',
                    page: currentPage,
                    pageSize: pageSize,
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
        console.log('FALLO AL ACTUALIZAR USUARIO ', error);
    }
}

function* setUpdatetOrderColumns({ payload }: PayloadAction<_OrderColumnsRequest[]>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            genericRequest.updatePreferences,
            payload,
        );
        if (response.success) {
            yield put(actions.dashboard.usuarioConfiguracion.getOrderColumns(payload[0].vistaId));
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Preferencias de columnas actualizadas',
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
        console.log('ERROR ACTUALIZAR PREFERENCIAS ', error);
    }
}

export function* watchUsuarioConfiguracionSagas() {
    yield takeLatest(actions.dashboard.usuarioConfiguracion.getOrderColumns.type, getPreferences);
    yield takeLatest(
        actions.dashboard.usuarioConfiguracion.setUpdatetOrderColumns.type,
        setUpdatetOrderColumns,
    );
    yield takeLatest(
        actions.dashboard.usuarioConfiguracion.getSearchUsuarioConfiguracion.type,
        getSearchUsuarioConfiguracion,
    );
    yield takeLatest(
        actions.dashboard.usuarioConfiguracion.setUpdatetOrderColumns.type,
        setUpdatetOrderColumns,
    );
    yield takeLatest(
        actions.dashboard.usuarioConfiguracion.updateUsuarioConfiguracion.type,
        updateUsuario,
    );
}
