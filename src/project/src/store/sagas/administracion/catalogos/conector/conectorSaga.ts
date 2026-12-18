import type { SagaIterator } from 'redux-saga';
import { call, put, select, takeLatest } from 'redux-saga/effects';
import type { PayloadAction } from '@reduxjs/toolkit';

import { actions } from 'store/slices';
import { conectorMapper } from './conectorMapper';
import { conectorRequest } from './conectorRequest';
import type { _Conector, _ConectorResponse } from 'models/administracion/catalogos/conector';
import type { _SchemaConector } from 'pages/administracion/catalogos/conector/schemaConector';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import type { RootState } from 'store/index';

const pagination = (state: RootState) =>
    state.administracion.catalogos.conectorReducer.response.data.info;

function* getPreferences({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            conectorRequest.getPreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.conectorActions.setOrderColumns(
                    conectorMapper.fromApiOrderColumns(response.data),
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
        console.log('ERROR ORDERCOLUMNS CONECTOR ', error);
    }
}

function* getSearchConector({ payload }: PayloadAction<_RequestParamsSearch>) {
    try {
        const response: _ResponseApi<_ResponseApiData<_ConectorResponse>> = yield call(
            conectorRequest.search,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.conectorActions.getOrderColumns(
                    response.data.metadata.vista.id,
                ),
            );
            yield put(
                actions.administracion.catalogos.conectorActions.setSearchConector(
                    conectorMapper.fromApi(response.data),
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
        console.log('ERROR EN SEARCH CONECTOR ', error);
    }
}

function* addConector({ payload }: PayloadAction<_SchemaConector>): SagaIterator {
    try {
        const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
        const response: _ResponseApi = yield call(
            conectorRequest.add,
            conectorMapper.toApi(payload),
        );
        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Conector agregado correctamente.',
                    type: 'success',
                }),
            );
            yield put(
                actions.administracion.catalogos.conectorActions.getSearchConector({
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
        console.log('ERROR AL AGREGAR CONVEION');
    }
}

function* updateConector({
    payload,
}: PayloadAction<_UpdateRequestCatalog<_SchemaConector>>): SagaIterator {
    try {
        const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
        const response: _ResponseApi = yield call(conectorRequest.update, payload);
        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Conector actualizado correctamente.',
                    type: 'success',
                }),
            );
            yield put(
                actions.administracion.catalogos.conectorActions.getSearchConector({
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
        console.log('FALLO AL ACTUALIZAR CONVEION ', error);
    }
}

function* deleteConector({ payload }: PayloadAction<number>): SagaIterator {
    try {
        const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
        const response: _ResponseApi = yield call(conectorRequest.delete, payload);
        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Conector eliminado correctamente.',
                    type: 'success',
                }),
            );
            yield put(
                actions.administracion.catalogos.conectorActions.getSearchConector({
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
        console.log('FALLO AL ELIMINAR CONVEION ', error);
    }
}

function* setUpdatetOrderColumns({ payload }: PayloadAction<_OrderColumnsRequest[]>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            conectorRequest.updatePreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.conectorActions.getOrderColumns(
                    payload[0].vistaId,
                ),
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
        console.log('ERROR ACTUALIZAR PREFERENCIAS ', error);
    }
}

export function* watchConectorSagas() {
    yield takeLatest(
        actions.administracion.catalogos.conectorActions.getOrderColumns.type,
        getPreferences,
    );
    yield takeLatest(
        actions.administracion.catalogos.conectorActions.setUpdatetOrderColumns.type,
        setUpdatetOrderColumns,
    );
    yield takeLatest(
        actions.administracion.catalogos.conectorActions.getSearchConector.type,
        getSearchConector,
    );
    yield takeLatest(
        actions.administracion.catalogos.conectorActions.addConector.type,
        addConector,
    );
    yield takeLatest(
        actions.administracion.catalogos.conectorActions.updateConector.type,
        updateConector,
    );
    yield takeLatest(
        actions.administracion.catalogos.conectorActions.deleteConector.type,
        deleteConector,
    );
}
