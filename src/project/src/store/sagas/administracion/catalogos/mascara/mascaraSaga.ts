import type { SagaIterator } from 'redux-saga';
import { call, put, select, takeLatest } from 'redux-saga/effects';
import type { PayloadAction } from '@reduxjs/toolkit';

import { actions } from 'store/slices';
import type { RootState } from 'store/index';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import type { _MascaraResponse } from 'models/administracion/catalogos/mascara';
import type { _SchemaMascara } from 'pages/administracion/catalogos/mascara/schemaMascara';
import { mascaraMapper } from './mascaraMapper';
import { mascaraRequest } from './mascaraRequest';

const pagination = (state: RootState) =>
    state.administracion.catalogos.mascaraReducer.response.data.info;

function* getPreferences({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            mascaraRequest.getPreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.mascaraActions.setOrderColumns(
                    mascaraMapper.fromApiOrderColumns(response.data),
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
        console.log('ERROR ORDERCOLUMNS MASCARA ', error);
    }
}

function* getSearchMascara({ payload }: PayloadAction<_RequestParamsSearch>) {
    try {
        const response: _ResponseApi<_ResponseApiData<_MascaraResponse>> = yield call(
            mascaraRequest.search,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.mascaraActions.setSearchMascara(
                    mascaraMapper.fromApi(response.data),
                ),
            );
            const vistaId = response.data.metadata?.vista?.id;
            if (vistaId) {
                yield put(
                    actions.administracion.catalogos.mascaraActions.getOrderColumns(vistaId),
                );
            }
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
        console.log('ERROR SEARCH MASCARA ', error);
    }
}

function* addMascara({ payload }: PayloadAction<_SchemaMascara>) : SagaIterator {
    try {
        const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
        const response: _ResponseApi = yield call(mascaraRequest.add, mascaraMapper.toApi(payload));
        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Máscara agregada correctamente.',
                    type: 'success',
                }),
            );
            yield put(
                actions.administracion.catalogos.mascaraActions.getSearchMascara({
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
        console.log('ERROR AGREGAR MASCARA ', error);
    }
}

function* updateMascara({ payload }: PayloadAction<_UpdateRequestCatalog<_SchemaMascara>>) : SagaIterator {
    try {
        const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
        const response: _ResponseApi = yield call(mascaraRequest.update, {
            catalogItemId: payload.catalogItemId,
            ...mascaraMapper.toApi(payload),
        });
        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Máscara actualizada correctamente.',
                    type: 'success',
                }),
            );
            yield put(
                actions.administracion.catalogos.mascaraActions.getSearchMascara({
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
        console.log('ERROR ACTUALIZAR MASCARA ', error);
    }
}

function* deleteMascara({ payload }: PayloadAction<number>) : SagaIterator {
    try {
        const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
        const response: _ResponseApi = yield call(mascaraRequest.delete, payload);
        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Máscara eliminada correctamente.',
                    type: 'success',
                }),
            );
            yield put(
                actions.administracion.catalogos.mascaraActions.getSearchMascara({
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
        console.log('ERROR ELIMINAR MASCARA ', error);
    }
}

function* setUpdatetOrderColumns({ payload }: PayloadAction<_OrderColumnsRequest[]>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            mascaraRequest.updatePreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.mascaraActions.getOrderColumns(payload[0].vistaId),
            );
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
        console.log('ERROR PREFERENCIAS MASCARA ', error);
    }
}

export function* watchMascaraSagas() {
    yield takeLatest(actions.administracion.catalogos.mascaraActions.getOrderColumns.type, getPreferences);
    yield takeLatest(actions.administracion.catalogos.mascaraActions.getSearchMascara.type, getSearchMascara);
    yield takeLatest(actions.administracion.catalogos.mascaraActions.addMascara.type, addMascara);
    yield takeLatest(actions.administracion.catalogos.mascaraActions.updateMascara.type, updateMascara);
    yield takeLatest(actions.administracion.catalogos.mascaraActions.deleteMascara.type, deleteMascara);
    yield takeLatest(
        actions.administracion.catalogos.mascaraActions.setUpdatetOrderColumns.type,
        setUpdatetOrderColumns,
    );
}
