import { call, put, select, takeLatest } from 'redux-saga/effects';
import type { PayloadAction } from '@reduxjs/toolkit';

import { actions } from 'store/slices';
import type { RootState } from 'store/index';
import { parentescoRequest } from './parentescoRequest';
import type { _ParentescoResponse } from 'models/administracion/catalogos/parentesco';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import { parentescoMapper } from './parentescoMapper';
import type { _SchemaParentesco } from 'pages/administracion/catalogos/parentescos/schemaParentesco';
import { apiCall } from 'src/utils/sagaUtils';

const pagination = (state: RootState) =>
    state.administracion.catalogos.parentescoReducer.response.data.info;

function* getPreferences({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            parentescoRequest.getPreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.parentescoActions.setOrderColumns(
                    parentescoMapper.fromApiOrderColumns(response.data),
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
        console.log('ERROR ORDERCOLUMNS PARENTESCO ', error);
    }
}

function* getSearchParentesco({ payload }: PayloadAction<_RequestParamsSearch>) {
    try {
        const response: _ResponseApi<_ResponseApiData<_ParentescoResponse>> = yield call(
            parentescoRequest.search,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.parentescoActions.getOrderColumns(
                    response.data.metadata.vista.id,
                ),
            );
            yield put(
                actions.administracion.catalogos.parentescoActions.setSearchParentesco(
                    parentescoMapper.fromApi(response.data),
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
        console.log('ERROR EN SEARCH PARENTESCO ', error);
    }
}

function* addParentesco({ payload }: PayloadAction<_SchemaParentesco>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_ParentescoResponse> | null = yield* apiCall(
        parentescoRequest.add,
        parentescoMapper.toApi(payload),
    );
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Parentesco agregado correctamente.',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.parentescoActions.getSearchParentesco({
                busqueda: '',
                page: currentPage,
                pageSize: pageSize,
            }),
        );
    }
}

function* updateParentesco({ payload }: PayloadAction<_UpdateRequestCatalog<_SchemaParentesco>>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_ParentescoResponse> | null = yield apiCall(
        parentescoRequest.update,
        {
            catalogItemId: payload.catalogItemId,
            ...parentescoMapper.toApi(payload),
        },
    );
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Parentesco actualizado correctamente.',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.parentescoActions.getSearchParentesco({
                busqueda: '',
                page: currentPage,
                pageSize: pageSize,
            }),
        );
    }
}

function* deleteParentesco({ payload }: PayloadAction<number>) {
    try {
        const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
        const response: _ResponseApi<_ParentescoResponse> = yield call(
            parentescoRequest.delete,
            payload,
        );
        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Parentesco eliminado correctamente.',
                    type: 'success',
                }),
            );
            yield put(
                actions.administracion.catalogos.parentescoActions.getSearchParentesco({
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
        console.log('FALLO AL ELIMINAR PARENTESCO ', error);
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Error al eliminar parentesco.',
                type: 'error',
            }),
        );
    }
}

function* setUpdatetOrderColumns({ payload }: PayloadAction<_OrderColumnsRequest[]>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            parentescoRequest.updatePreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.parentescoActions.getOrderColumns(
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
        console.log('ERROR ACTUALIZAR PREFERENCIAS PARENTESCO', error);
    }
}

export function* watchParentescoSagas() {
    yield takeLatest(
        actions.administracion.catalogos.parentescoActions.getOrderColumns.type,
        getPreferences,
    );
    yield takeLatest(
        actions.administracion.catalogos.parentescoActions.getSearchParentesco.type,
        getSearchParentesco,
    );
    yield takeLatest(
        actions.administracion.catalogos.parentescoActions.addParentesco.type,
        addParentesco,
    );
    yield takeLatest(
        actions.administracion.catalogos.parentescoActions.updateParentesco.type,
        updateParentesco,
    );
    yield takeLatest(
        actions.administracion.catalogos.parentescoActions.deleteParentesco.type,
        deleteParentesco,
    );
    yield takeLatest(
        actions.administracion.catalogos.parentescoActions.setUpdatetOrderColumns.type,
        setUpdatetOrderColumns,
    );
}
