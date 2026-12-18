import type { SagaIterator } from 'redux-saga';
import { call, put, select, takeLatest } from 'redux-saga/effects';
import type { PayloadAction } from '@reduxjs/toolkit';

import { actions } from 'store/slices';
import type { RootState } from 'store/index';
import { reglasInterpretacionesMapper } from './reglasInterpretacionesMapper';
import { reglasInterpretacionesRequest } from './reglasInterpretacionesRequest';
import type { _ReglasInterpretacionesResponse } from 'models/administracion/catalogos/reglasInterpretaciones';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import type { _ReglasInterpretacionesFormOutput } from 'pages/administracion/catalogos/reglasInterpretaciones/schemaReglasInterpretaciones';
import {
    getCatalogDependencies,
    getCatalogDependenciesValidation,
    getCatalogs,
} from '../baseCatalog/sagaCatalog';

const pagination = (state: RootState) =>
    state.administracion.catalogos.reglasInterpretacionesReducer.response.data.info;

function* getPreferences({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            reglasInterpretacionesRequest.getPreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.reglasInterpretacionesActions.setOrderColumns(
                    reglasInterpretacionesMapper.fromApiOrderColumns(response.data),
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
        console.log('ERROR ORDERCOLUMNS REGLAS INTERPRETACIONES ', error);
    }
}

function* getSearchReglasInterpretaciones({ payload }: PayloadAction<_RequestParamsSearch>) {
    try {
        const response: _ResponseApi<_ResponseApiData<_ReglasInterpretacionesResponse>> =
            yield call(reglasInterpretacionesRequest.search, payload);
        if (response.success) {
            yield put(
                actions.administracion.catalogos.reglasInterpretacionesActions.getOrderColumns(
                    response.data.metadata.vista.id,
                ),
            );
            yield put(
                actions.administracion.catalogos.reglasInterpretacionesActions.setSearchReglasInterpretaciones(
                    reglasInterpretacionesMapper.fromApi(response.data),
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
        console.log('ERROR SEARCH REGLAS INTERPRETACIONES ', error);
    }
}

function* addReglasInterpretaciones({ payload }: PayloadAction<_ReglasInterpretacionesFormOutput>) : SagaIterator {
    try {
        const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
        const response: _ResponseApi = yield call(reglasInterpretacionesRequest.add, payload);
        if (response.success) {
            yield put(
                actions.administracion.catalogos.reglasInterpretacionesActions.getSearchReglasInterpretaciones(
                    {
                        busqueda: '',
                        page: currentPage,
                        pageSize,
                    },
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
        console.log('ERROR ADD REGLAS INTERPRETACIONES ', error);
    }
}

function* updateReglasInterpretaciones({
    payload,
}: PayloadAction<_UpdateRequestCatalog<_ReglasInterpretacionesFormOutput>>) : SagaIterator {
    try {
        const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
        const response: _ResponseApi = yield call(reglasInterpretacionesRequest.update, {
            catalogItemId: payload.catalogItemId,
            ...reglasInterpretacionesMapper.toApi(payload),
        });
        if (response.success) {
            yield put(
                actions.administracion.catalogos.reglasInterpretacionesActions.getSearchReglasInterpretaciones(
                    {
                        busqueda: '',
                        page: currentPage,
                        pageSize,
                    },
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
        console.log('ERROR UPDATE REGLAS INTERPRETACIONES ', error);
    }
}

function* deleteReglasInterpretaciones({ payload }: PayloadAction<number>) : SagaIterator {
    try {
        const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
        const response: _ResponseApi = yield call(reglasInterpretacionesRequest.delete, payload);
        if (response.success) {
            yield put(
                actions.administracion.catalogos.reglasInterpretacionesActions.getSearchReglasInterpretaciones(
                    {
                        busqueda: '',
                        page: currentPage,
                        pageSize,
                    },
                ),
            );
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Regla interpretaciones eliminado correctamente.',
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
        console.log('ERROR DELETE REGLAS INTERPRETACIONES ', error);
    }
}

function* setUpdatetOrderColumns({ payload }: PayloadAction<_OrderColumnsRequest[]>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            reglasInterpretacionesRequest.updatePreferences,
            payload,
        );
        if (response.success) {
        }
    } catch (error) {
        console.log('ERROR ORDERCOLUMNS REGLAS INTERPRETACIONES ', error);
    }
}

export function* watchReglasInterpretacionesSagas() {
    yield takeLatest(
        actions.administracion.catalogos.reglasInterpretacionesActions.getCatalogDependencies.type,
        getCatalogDependencies(
            actions.administracion.catalogos.reglasInterpretacionesActions.setCatalogDependencies,
        ),
    );

    yield takeLatest(
        actions.administracion.catalogos.reglasInterpretacionesActions
            .getCatalogDependenciesValidation.type,
        getCatalogDependenciesValidation(
            actions.administracion.catalogos.reglasInterpretacionesActions
                .setCatalogDependenciesValidation,
        ),
    );

    yield takeLatest(
        actions.administracion.catalogos.reglasInterpretacionesActions.getCatalogs.type,
        getCatalogs,
    );
    yield takeLatest(
        actions.administracion.catalogos.reglasInterpretacionesActions.getOrderColumns.type,
        getPreferences,
    );
    yield takeLatest(
        actions.administracion.catalogos.reglasInterpretacionesActions.setUpdatetOrderColumns.type,
        setUpdatetOrderColumns,
    );
    yield takeLatest(
        actions.administracion.catalogos.reglasInterpretacionesActions
            .getSearchReglasInterpretaciones.type,
        getSearchReglasInterpretaciones,
    );
    yield takeLatest(
        actions.administracion.catalogos.reglasInterpretacionesActions.addReglasInterpretaciones
            .type,
        addReglasInterpretaciones,
    );
    yield takeLatest(
        actions.administracion.catalogos.reglasInterpretacionesActions.updateReglasInterpretaciones
            .type,
        updateReglasInterpretaciones,
    );
    yield takeLatest(
        actions.administracion.catalogos.reglasInterpretacionesActions.deleteReglasInterpretaciones
            .type,
        deleteReglasInterpretaciones,
    );
}
