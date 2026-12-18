import { call, put, select, takeLatest } from 'redux-saga/effects';
import type { PayloadAction } from '@reduxjs/toolkit';

import { actions } from 'store/slices';
import { almacenMapper } from './almacenMapper';
import { almacenRequest } from './almacenRequest';
import type { _Almacen, _AlmacenResponse } from 'models/administracion/catalogos/almacen';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import type { _SchemaAlmacen } from 'pages/administracion/catalogos/almacen/schemaAlmacen';
import type { RootState } from 'store/index';
import { apiCall } from 'src/utils/sagaUtils';

const pagination = (state: RootState) =>
    state.administracion.catalogos.almacenReducer.response.data.info;

function* getPreferences({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            almacenRequest.getPreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.almacenActions.setOrderColumns(
                    almacenMapper.fromApiOrderColumns(response.data),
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
        console.log('ERROR ORDERCOLUMNS ALMACEN ', error);
    }
}

function* getSearchAlmacen({ payload }: PayloadAction<_RequestParamsSearch>) {
    try {
        const response: _ResponseApi<_ResponseApiData<_AlmacenResponse>> = yield call(
            almacenRequest.search,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.almacenActions.getOrderColumns(
                    response.data.metadata.vista.id,
                ),
            );
            yield put(
                actions.administracion.catalogos.almacenActions.setSearchAlmacen(
                    almacenMapper.fromApi(response.data),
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
        console.log('ERROR SEARCH ALMACEN ', error);
    }
}

function* addAlmacen({ payload }: PayloadAction<_SchemaAlmacen>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_AlmacenResponse> | null = yield* apiCall(
        almacenRequest.add,
        payload,
    );
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Almacén agregado correctamente',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.almacenActions.getSearchAlmacen({
                busqueda: '',
                page: currentPage,
                pageSize,
            }),
        );
    }
}

function* updateAlmacen({ payload }: PayloadAction<_UpdateRequestCatalog<_SchemaAlmacen>>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_AlmacenResponse> | null = yield* apiCall(
        almacenRequest.update,
        payload,
    );
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Almacén actualizado correctamente',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.almacenActions.getSearchAlmacen({
                busqueda: '',
                page: currentPage,
                pageSize,
            }),
        );
    }
}

function* deleteAlmacen({ payload }: PayloadAction<number>) {
    try {
        const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
        const response: _ResponseApi<_Almacen> = yield call(almacenRequest.delete, payload);
        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Almacén eliminado correctamente',
                    type: 'success',
                }),
            );
            yield put(
                actions.administracion.catalogos.almacenActions.getSearchAlmacen({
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
        console.log('ERROR DELETE ALMACEN ', error);
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Error al eliminar el almacén',
                type: 'error',
            }),
        );
    }
}

function* setUpdatetOrderColumns({ payload }: PayloadAction<_OrderColumnsRequest[]>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            almacenRequest.updatePreferences,
            payload,
        );
        if (response.success) {
            const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Preferencias actualizadas correctamente',
                    type: 'success',
                }),
            );
            yield put(
                actions.administracion.catalogos.almacenActions.getSearchAlmacen({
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
        console.log('ERROR UPDATE PREFERENCES ', error);
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Error al actualizar las preferencias',
                type: 'error',
            }),
        );
    }
}

export function* watchAlmacenSaga() {
    yield takeLatest(
        actions.administracion.catalogos.almacenActions.getOrderColumns.type,
        getPreferences,
    );
    yield takeLatest(
        actions.administracion.catalogos.almacenActions.getSearchAlmacen.type,
        getSearchAlmacen,
    );
    yield takeLatest(actions.administracion.catalogos.almacenActions.addAlmacen.type, addAlmacen);
    yield takeLatest(
        actions.administracion.catalogos.almacenActions.updateAlmacen.type,
        updateAlmacen,
    );
    yield takeLatest(
        actions.administracion.catalogos.almacenActions.deleteAlmacen.type,
        deleteAlmacen,
    );
    yield takeLatest(
        actions.administracion.catalogos.almacenActions.setUpdatetOrderColumns.type,
        setUpdatetOrderColumns,
    );
}
