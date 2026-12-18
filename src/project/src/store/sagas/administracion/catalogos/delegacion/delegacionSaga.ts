import { call, put, select, takeLatest } from 'redux-saga/effects';
import type { PayloadAction } from '@reduxjs/toolkit';

import { actions } from 'store/slices';
import type { RootState } from 'store/index';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import { delegacionRequest } from './delegacionRequest';
import { delegacionMapper } from './delegacionMapper';
import type { _DelegacionResponse } from 'models/administracion/catalogos/delegaciones';
import type { _SchemaDelegacion } from 'pages/administracion/catalogos/delegacion/schemaDelegacion';
import { apiCall } from 'src/utils/sagaUtils';

const pagination = (state: RootState) =>
    state.administracion.catalogos.delegacionReducer.response.data.info;

function* getPreferences({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            delegacionRequest.getPreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.delegacionActions.setOrderColumns(
                    delegacionMapper.fromApiOrderColumns(response.data),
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
        console.log('ERROR ORDERCOLUMNS DELEGACION ', error);
    }
}

function* getSearchDelegacion({ payload }: PayloadAction<_RequestParamsSearch>) {
    try {
        const response: _ResponseApi<_ResponseApiData<_DelegacionResponse>> = yield call(
            delegacionRequest.search,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.delegacionActions.getOrderColumns(
                    response.data.metadata.vista.id,
                ),
            );
            yield put(
                actions.administracion.catalogos.delegacionActions.setSearchDelegacion(
                    delegacionMapper.fromApi(response.data),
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
        console.log('ERROR EN SEARCH DELEGACION ', error);
    }
}

function* addDelegacion({ payload }: PayloadAction<_SchemaDelegacion>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_ResponseApiData<_DelegacionResponse>> = yield apiCall(
        delegacionRequest.add,
        delegacionMapper.toApi(payload),
    );
    if (response.success) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Delegacion agregado correctamente.',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.delegacionActions.getSearchDelegacion({
                busqueda: '',
                page: currentPage,
                pageSize: pageSize,
            }),
        );
    }
}

function* updateDelegacion({ payload }: PayloadAction<_UpdateRequestCatalog<_SchemaDelegacion>>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_DelegacionResponse> | null = yield* apiCall(
        delegacionRequest.update,
        {
            catalogItemId: payload.catalogItemId,
            ...delegacionMapper.toApi(payload),
        },
    );
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Delegacion actualizado correctamente.',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.delegacionActions.getSearchDelegacion({
                busqueda: '',
                page: currentPage,
                pageSize: pageSize,
            }),
        );
    }
}

function* deleteDelegacion({ payload }: PayloadAction<number>) {
    try {
        const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
        const response: _ResponseApi<_DelegacionResponse> = yield call(
            delegacionRequest.delete,
            payload,
        );
        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Delegacion eliminado correctamente.',
                    type: 'success',
                }),
            );
            yield put(
                actions.administracion.catalogos.delegacionActions.getSearchDelegacion({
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
        console.log('FALLO AL ELIMINAR DELEGACION ', error);
    }
}

function* setUpdatetOrderColumns({ payload }: PayloadAction<_OrderColumnsRequest[]>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            delegacionRequest.updatePreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.delegacionActions.getOrderColumns(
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

export function* watchDelegacionSagas() {
    yield takeLatest(
        actions.administracion.catalogos.delegacionActions.getOrderColumns.type,
        getPreferences,
    );
    yield takeLatest(
        actions.administracion.catalogos.delegacionActions.getSearchDelegacion.type,
        getSearchDelegacion,
    );
    yield takeLatest(
        actions.administracion.catalogos.delegacionActions.addDelegacion.type,
        addDelegacion,
    );
    yield takeLatest(
        actions.administracion.catalogos.delegacionActions.updateDelegacion.type,
        updateDelegacion,
    );
    yield takeLatest(
        actions.administracion.catalogos.delegacionActions.deleteDelegacion.type,
        deleteDelegacion,
    );
    yield takeLatest(
        actions.administracion.catalogos.delegacionActions.setUpdatetOrderColumns.type,
        setUpdatetOrderColumns,
    );
}
