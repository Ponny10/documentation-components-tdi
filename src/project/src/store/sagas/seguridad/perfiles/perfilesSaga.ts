import { call, put, select, takeLatest } from 'redux-saga/effects';
import type { PayloadAction } from '@reduxjs/toolkit';

import { actions } from 'store/slices';
import { apiCall } from 'src/utils/sagaUtils';
import { perfilesMapper } from './perfilesMapper';
import { perfilesRequest } from './perfilesRequest';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import type { _PerfilResponse } from 'models/seguridad/perfiles';
import type { _SchemaPerfil } from 'pages/seguridad/perfiles/schemaPerfil';
import type { RootState } from 'store/index';

const pagination = (state: RootState) => state.seguridad.perfiles.response.data.info;

function* getPreferences({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            perfilesRequest.getPreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.seguridad.perfiles.setOrderColumns(
                    perfilesMapper.fromApiOrderColumns(response.data),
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
        console.log('ERROR ORDERCOLUMNS PERFIL ', error);
    }
}

function* getSearchPerfil({ payload }: PayloadAction<_RequestParamsSearch>) {
    try {
        const response: _ResponseApi<_ResponseApiData<_PerfilResponse>> = yield call(
            perfilesRequest.search,
            payload,
        );
        if (response.success) {
            yield put(actions.seguridad.perfiles.getOrderColumns(response.data.metadata.vista.id));
            yield put(
                actions.seguridad.perfiles.setSearchPerfil(perfilesMapper.fromApi(response.data)),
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
        console.log('ERROR SEARCH PERFIL ', error);
    }
}

function* addPerfil({ payload }: PayloadAction<_SchemaPerfil>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_PerfilResponse> | null = yield* apiCall(
        perfilesRequest.add,
        perfilesMapper.toApi(payload),
    );

    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Perfil agregado correctamente.',
                type: 'success',
            }),
        );
        yield put(
            actions.seguridad.perfiles.getSearchPerfil({
                busqueda: '',
                page: currentPage,
                pageSize,
            }),
        );
    }
}

function* updatePerfil({ payload }: PayloadAction<_UpdateRequestCatalog<_SchemaPerfil>>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_PerfilResponse> | null = yield* apiCall(
        perfilesRequest.update,
        {
            catalogItemId: payload.catalogItemId,
            ...perfilesMapper.toApi(payload),
        },
    );

    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Perfil actualizado correctamente.',
                type: 'success',
            }),
        );
        yield put(
            actions.seguridad.perfiles.getSearchPerfil({
                busqueda: '',
                page: currentPage,
                pageSize,
            }),
        );
    }
}

function* deletePerfil({ payload }: PayloadAction<number>) {
    try {
        const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
        const response: _ResponseApi<_PerfilResponse> = yield call(perfilesRequest.delete, payload);
        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Perfil eliminado correctamente.',
                    type: 'success',
                }),
            );
            yield put(
                actions.seguridad.perfiles.getSearchPerfil({
                    busqueda: '',
                    page: currentPage,
                    pageSize,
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
        console.log('ERROR DELETE PERFIL ', error);
    }
}

function* setUpdatetOrderColumns({ payload }: PayloadAction<_OrderColumnsRequest[]>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            perfilesRequest.updatePreferences,
            payload,
        );
        if (response.success) {
            yield put(actions.seguridad.perfiles.getOrderColumns(payload[0].vistaId));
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
        console.log('ERROR UPDATE PREFERENCES PERFIL ', error);
    }
}

export function* watchPerfilesSaga() {
    yield takeLatest(actions.seguridad.perfiles.getOrderColumns.type, getPreferences);
    yield takeLatest(actions.seguridad.perfiles.getSearchPerfil.type, getSearchPerfil);
    yield takeLatest(actions.seguridad.perfiles.addPerfil.type, addPerfil);
    yield takeLatest(actions.seguridad.perfiles.updatePerfil.type, updatePerfil);
    yield takeLatest(actions.seguridad.perfiles.deletePerfil.type, deletePerfil);
    yield takeLatest(
        actions.seguridad.perfiles.setUpdatetOrderColumns.type,
        setUpdatetOrderColumns,
    );
}
