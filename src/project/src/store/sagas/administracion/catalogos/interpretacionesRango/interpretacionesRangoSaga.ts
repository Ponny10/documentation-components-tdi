import type { SagaIterator } from 'redux-saga';
import { call, put, select, takeLatest } from 'redux-saga/effects';
import type { PayloadAction } from '@reduxjs/toolkit';

import { actions } from 'store/slices';
import type { RootState } from 'store/index';
import { interpretacionesRangoMapper } from './interpretacionesRangoMapper';
import { interpretacionesRangoRequest } from './interpretacionesRangoRequest';
import type { _InterpretacionesRangoResponse } from 'models/administracion/catalogos/interpretacionesRango';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import type { _InterpretacionesRangoFormOutput } from 'pages/administracion/catalogos/interpretacionesRango/schemaInterpretacionesRango';
import {
    getCatalogDependencies,
    getCatalogDependenciesValidation,
    getCatalogs,
} from '../baseCatalog/sagaCatalog';

const pagination = (state: RootState) =>
    state.administracion.catalogos.interpretacionesRangoReducer.response.data.info;

function* getPreferences({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            interpretacionesRangoRequest.getPreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.interpretacionesRangoActions.setOrderColumns(
                    interpretacionesRangoMapper.fromApiOrderColumns(response.data),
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
        console.log('ERROR ORDERCOLUMNS INTERPRETACIONES RANGO ', error);
    }
}

function* getSearchInterpretacionesRango({ payload }: PayloadAction<_RequestParamsSearch>) {
    try {
        const response: _ResponseApi<_ResponseApiData<_InterpretacionesRangoResponse>> = yield call(
            interpretacionesRangoRequest.search,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.interpretacionesRangoActions.getOrderColumns(
                    response.data.metadata.vista.id,
                ),
            );
            yield put(
                actions.administracion.catalogos.interpretacionesRangoActions.setSearchInterpretacionesRango(
                    interpretacionesRangoMapper.fromApi(response.data),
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
        console.log('ERROR SEARCH INTERPRETACIONES RANGO ', error);
    }
}

function* addInterpretacionesRango({ payload }: PayloadAction<_InterpretacionesRangoFormOutput>) : SagaIterator {
    try {
        const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
        const response: _ResponseApi = yield call(interpretacionesRangoRequest.add, payload);
        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Interpretación de rango agregada correctamente.',
                    type: 'success',
                }),
            );
            yield put(
                actions.administracion.catalogos.interpretacionesRangoActions.getSearchInterpretacionesRango(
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
        console.log('ERROR ADD INTERPRETACIONES RANGO ', error);
    }
}

function* updateInterpretacionesRango({
    payload,
}: PayloadAction<_UpdateRequestCatalog<_InterpretacionesRangoFormOutput>>) : SagaIterator {
    try {
        const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
        const response: _ResponseApi = yield call(interpretacionesRangoRequest.update, {
            catalogItemId: payload.catalogItemId,
            ...interpretacionesRangoMapper.toApi(payload),
        });
        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Interpretación de rango actualizada correctamente.',
                    type: 'success',
                }),
            );
            yield put(
                actions.administracion.catalogos.interpretacionesRangoActions.getSearchInterpretacionesRango(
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
        console.log('ERROR UPDATE INTERPRETACIONES RANGO ', error);
    }
}

function* deleteInterpretacionesRango({ payload }: PayloadAction<number>) : SagaIterator {
    try {
        const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
        const response: _ResponseApi = yield call(interpretacionesRangoRequest.delete, payload);
        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Interpretación de rango eliminada correctamente.',
                    type: 'success',
                }),
            );
            yield put(
                actions.administracion.catalogos.interpretacionesRangoActions.getSearchInterpretacionesRango(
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
        console.log('ERROR DELETE INTERPRETACIONES RANGO ', error);
    }
}

function* setUpdatetOrderColumns({ payload }: PayloadAction<_OrderColumnsRequest[]>) {
    try {
        yield call(interpretacionesRangoRequest.updatePreferences, payload);
    } catch (error) {
        console.log('ERROR UPDATE ORDERCOLUMNS INTERPRETACIONES RANGO ', error);
    }
}

export function* watchInterpretacionesRangoSaga() {
    yield takeLatest(
        actions.administracion.catalogos.interpretacionesRangoActions.getCatalogDependencies.type,
        getCatalogDependencies(
            actions.administracion.catalogos.interpretacionesRangoActions.setCatalogDependencies,
        ),
    );
    yield takeLatest(
        actions.administracion.catalogos.interpretacionesRangoActions
            .getCatalogDependenciesValidation.type,
        getCatalogDependenciesValidation(
            actions.administracion.catalogos.interpretacionesRangoActions
                .setCatalogDependenciesValidation,
        ),
    );
    yield takeLatest(
        actions.administracion.catalogos.interpretacionesRangoActions.getCatalogs.type,
        getCatalogs,
    );
    yield takeLatest(
        actions.administracion.catalogos.interpretacionesRangoActions.getOrderColumns.type,
        getPreferences,
    );
    yield takeLatest(
        actions.administracion.catalogos.interpretacionesRangoActions.setUpdatetOrderColumns.type,
        setUpdatetOrderColumns,
    );
    yield takeLatest(
        actions.administracion.catalogos.interpretacionesRangoActions.getSearchInterpretacionesRango
            .type,
        getSearchInterpretacionesRango,
    );
    yield takeLatest(
        actions.administracion.catalogos.interpretacionesRangoActions.addInterpretacionesRango.type,
        addInterpretacionesRango,
    );
    yield takeLatest(
        actions.administracion.catalogos.interpretacionesRangoActions.updateInterpretacionesRango
            .type,
        updateInterpretacionesRango,
    );
    yield takeLatest(
        actions.administracion.catalogos.interpretacionesRangoActions.deleteInterpretacionesRango
            .type,
        deleteInterpretacionesRango,
    );
}
