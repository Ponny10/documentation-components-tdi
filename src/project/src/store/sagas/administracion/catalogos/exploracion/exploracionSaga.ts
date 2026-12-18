import { call, put, select, takeLatest } from 'redux-saga/effects';
import type { PayloadAction } from '@reduxjs/toolkit';

import { actions } from 'store/slices';
import type { RootState } from 'store/index';
import type {
    _Exploracion,
    _ExploracionResponse,
} from 'models/administracion/catalogos/exploracion';
import { exploracionRequest } from './exploracionRequest';
import type { _SchemaExploracion } from 'pages/administracion/catalogos/exploracion/schemaExploracion';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import { exploracionMapper } from './exploracionMapper';
import {
    getCatalogDependencies,
    getCatalogDependenciesValidation,
    getCatalogs,
} from '../baseCatalog/sagaCatalog';
import { apiCall } from 'src/utils/sagaUtils';

const pagination = (state: RootState) =>
    state.administracion.catalogos.exploracionReducer.response.data.info;

function* getPreferences({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            exploracionRequest.getPreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.exploracionActions.setOrderColumns(
                    exploracionMapper.fromApiOrderColumns(response.data),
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
        console.log('ERROR ORDERCOLUMNS EXPLORACIÓN ', error);
    }
}

function* getSearchExploracion({ payload }: PayloadAction<_RequestParamsSearch>) {
    try {
        const response: _ResponseApi<_ResponseApiData<_ExploracionResponse>> = yield call(
            exploracionRequest.search,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.exploracionActions.getOrderColumns(
                    response.data.metadata.vista.id,
                ),
            );
            yield put(
                actions.administracion.catalogos.exploracionActions.setSearchExploracion(
                    exploracionMapper.fromApi(response.data),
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
        console.log('ERROR EN SEARCH EXPLORACIÓN', error);
    }
}

function* addExploracion({ payload }: PayloadAction<_SchemaExploracion>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_ExploracionResponse> | null = yield* apiCall(
        exploracionRequest.add,
        exploracionMapper.toApi(payload),
    );
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Exploración agregado correctamente.',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.exploracionActions.getSearchExploracion({
                busqueda: '',
                page: currentPage,
                pageSize: pageSize,
            }),
        );
    }
}

function* updateExploracion({ payload }: PayloadAction<_UpdateRequestCatalog<_SchemaExploracion>>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_ExploracionResponse> | null = yield* apiCall(
        exploracionRequest.update,
        {
            catalogItemId: payload.catalogItemId,
            ...exploracionMapper.toApi(payload),
        },
    );
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Exploración actualizado correctamente.',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.exploracionActions.getSearchExploracion({
                busqueda: '',
                page: currentPage,
                pageSize: pageSize,
            }),
        );
    }
}

function* deleteExploracion({ payload }: PayloadAction<number>) {
    try {
        const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
        const response: _ResponseApi<_ExploracionResponse> = yield call(
            exploracionRequest.delete,
            payload,
        );
        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Exploración eliminado correctamente.',
                    type: 'success',
                }),
            );
            yield put(
                actions.administracion.catalogos.exploracionActions.getSearchExploracion({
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
        console.log('FALLO AL ELIMINAR EXPLORACIÓN ', error);
    }
}

function* setUpdatetOrderColumns({ payload }: PayloadAction<_OrderColumnsRequest[]>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            exploracionRequest.updatePreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.exploracionActions.getOrderColumns(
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

export function* watchExploracionSagas() {
    yield takeLatest(
        actions.administracion.catalogos.exploracionActions.getCatalogDependencies.type,
        getCatalogDependencies(
            actions.administracion.catalogos.exploracionActions.setCatalogDependencies,
        ),
    );
    yield takeLatest(
        actions.administracion.catalogos.exploracionActions.getCatalogDependenciesValidation.type,
        getCatalogDependenciesValidation(
            actions.administracion.catalogos.exploracionActions.setCatalogDependenciesValidation,
        ),
    );
    yield takeLatest(
        actions.administracion.catalogos.exploracionActions.getCatalogs.type,
        getCatalogs,
    );
    yield takeLatest(
        actions.administracion.catalogos.exploracionActions.getOrderColumns.type,
        getPreferences,
    );
    yield takeLatest(
        actions.administracion.catalogos.exploracionActions.getSearchExploracion.type,
        getSearchExploracion,
    );
    yield takeLatest(
        actions.administracion.catalogos.exploracionActions.addExploracion.type,
        addExploracion,
    );
    yield takeLatest(
        actions.administracion.catalogos.exploracionActions.updateExploracion.type,
        updateExploracion,
    );
    yield takeLatest(
        actions.administracion.catalogos.exploracionActions.deleteExploracion.type,
        deleteExploracion,
    );
    yield takeLatest(
        actions.administracion.catalogos.exploracionActions.setUpdatetOrderColumns.type,
        setUpdatetOrderColumns,
    );
}
