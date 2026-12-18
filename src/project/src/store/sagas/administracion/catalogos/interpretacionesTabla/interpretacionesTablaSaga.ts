import type { SagaIterator } from 'redux-saga';
import { call, put, select, takeLatest } from 'redux-saga/effects';
import type { PayloadAction } from '@reduxjs/toolkit';

import { actions } from 'store/slices';
import type { RootState } from 'store/index';
import { interpretacionesTablaMapper } from './interpretacionesTablaMapper';
import { interpretacionesTablaRequest } from './interpretacionesTablaRequest';
import type { _InterpretacionesTablaResponse } from 'models/administracion/catalogos/interpretacionesTabla';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import type { _InterpretacionesTablaFormOutput } from 'pages/administracion/catalogos/interpretacionesTabla/schemaInterpretacionesTabla';
import {
    getCatalogDependencies,
    getCatalogDependenciesValidation,
    getCatalogs,
} from '../baseCatalog/sagaCatalog';

const pagination = (state: RootState) =>
    state.administracion.catalogos.interpretacionesTextoReducer.response.data.info;

function* getPreferences({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            interpretacionesTablaRequest.getPreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.interpretacionesTablaActions.setOrderColumns(
                    interpretacionesTablaMapper.fromApiOrderColumns(response.data),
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
        console.log('ERROR ORDERCOLUMNS INTERPRETACIONES TABLA ', error);
    }
}

function* getSearchInterpretacionesTabla({ payload }: PayloadAction<_RequestParamsSearch>) {
    try {
        const response: _ResponseApi<_ResponseApiData<_InterpretacionesTablaResponse>> = yield call(
            interpretacionesTablaRequest.search,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.interpretacionesTablaActions.getOrderColumns(
                    response.data.metadata.vista.id,
                ),
            );
            yield put(
                actions.administracion.catalogos.interpretacionesTablaActions.setSearchInterpretacionesTabla(
                    interpretacionesTablaMapper.fromApi(response.data),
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
        console.log('ERROR SEARCH INTERPRETACIONES TABLA ', error);
    }
}

function* addInterpretacionesTabla({
    payload,
}: PayloadAction<_InterpretacionesTablaFormOutput>): SagaIterator {
    try {
        const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
        const response: _ResponseApi<_ResponseApiData<any>> = yield call(
            interpretacionesTablaRequest.add,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.interpretacionesTablaActions.getSearchInterpretacionesTabla(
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
        console.log('ERROR ADD INTERPRETACIONES TABLA ', error);
    }
}

function* updateInterpretacionesTabla({
    payload,
}: PayloadAction<_UpdateRequestCatalog<_InterpretacionesTablaFormOutput>>): SagaIterator {
    try {
        const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
        const response: _ResponseApi = yield call(interpretacionesTablaRequest.update, {
            catalogItemId: payload.catalogItemId,
            ...interpretacionesTablaMapper.toApi(payload),
        });
        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Interpretación de texto actualizada correctamente.',
                    type: 'success',
                }),
            );
            yield put(
                actions.administracion.catalogos.interpretacionesTablaActions.getSearchInterpretacionesTabla(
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
        console.log('ERROR UPDATE INTERPRETACIONES TABLA ', error);
    }
}

function* deleteInterpretacionesTabla({ payload }: PayloadAction<number>): SagaIterator {
    try {
        const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
        const response: _ResponseApi = yield call(interpretacionesTablaRequest.delete, payload);
        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Interpretación de texto eliminada correctamente.',
                    type: 'success',
                }),
            );
            yield put(
                actions.administracion.catalogos.interpretacionesTablaActions.getSearchInterpretacionesTabla(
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
        console.log('ERROR DELETE INTERPRETACIONES TABLA ', error);
    }
}

function* setUpdatetOrderColumns({ payload }: PayloadAction<_OrderColumnsRequest[]>) {
    try {
        yield call(interpretacionesTablaRequest.updatePreferences, payload);
    } catch (error) {
        console.log('ERROR UPDATE ORDERCOLUMNS INTERPRETACIONES TABLA ', error);
    }
}

export function* watchInterpretacionesTablaSaga() {
    yield takeLatest(
        actions.administracion.catalogos.interpretacionesTablaActions.getCatalogDependencies.type,
        getCatalogDependencies(
            actions.administracion.catalogos.interpretacionesTablaActions.setCatalogDependencies,
        ),
    );
    yield takeLatest(
        actions.administracion.catalogos.interpretacionesTablaActions
            .getCatalogDependenciesValidation.type,
        getCatalogDependenciesValidation(
            actions.administracion.catalogos.interpretacionesTablaActions
                .setCatalogDependenciesValidation,
        ),
    );
    yield takeLatest(
        actions.administracion.catalogos.interpretacionesTablaActions.getCatalogs.type,
        getCatalogs,
    );
    yield takeLatest(
        actions.administracion.catalogos.interpretacionesTablaActions.getOrderColumns.type,
        getPreferences,
    );
    yield takeLatest(
        actions.administracion.catalogos.interpretacionesTablaActions.setUpdatetOrderColumns.type,
        setUpdatetOrderColumns,
    );
    yield takeLatest(
        actions.administracion.catalogos.interpretacionesTablaActions.getSearchInterpretacionesTabla
            .type,
        getSearchInterpretacionesTabla,
    );
    yield takeLatest(
        actions.administracion.catalogos.interpretacionesTablaActions.addInterpretacionesTabla.type,
        addInterpretacionesTabla,
    );
    yield takeLatest(
        actions.administracion.catalogos.interpretacionesTablaActions.updateInterpretacionesTabla
            .type,
        updateInterpretacionesTabla,
    );
    yield takeLatest(
        actions.administracion.catalogos.interpretacionesTablaActions.deleteInterpretacionesTabla
            .type,
        deleteInterpretacionesTabla,
    );
}
