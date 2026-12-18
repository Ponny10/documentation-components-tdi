import type { SagaIterator } from 'redux-saga';
import { call, put, select, takeLatest } from 'redux-saga/effects';
import type { PayloadAction } from '@reduxjs/toolkit';

import { actions } from 'store/slices';
import type { RootState } from 'store/index';
import { interpretacionesTextoMapper } from './interpretacionesTextoMapper';
import { interpretacionesTextoRequest } from './interpretacionesTextoRequest';
import type { _InterpretacionesTextoResponse } from 'models/administracion/catalogos/interpretacionesTexto';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import type { _InterpretacionesTextoFormOutput } from 'pages/administracion/catalogos/interpretacionesTexto/schemaInterpretacionesTexto';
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
            interpretacionesTextoRequest.getPreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.interpretacionesTextoActions.setOrderColumns(
                    interpretacionesTextoMapper.fromApiOrderColumns(response.data),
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
        console.log('ERROR ORDERCOLUMNS INTERPRETACIONES TEXTO ', error);
    }
}

function* getSearchInterpretacionesTexto({ payload }: PayloadAction<_RequestParamsSearch>) {
    try {
        const response: _ResponseApi<_ResponseApiData<_InterpretacionesTextoResponse>> = yield call(
            interpretacionesTextoRequest.search,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.interpretacionesTextoActions.getOrderColumns(
                    response.data.metadata.vista.id,
                ),
            );
            yield put(
                actions.administracion.catalogos.interpretacionesTextoActions.setSearchInterpretacionesTexto(
                    interpretacionesTextoMapper.fromApi(response.data),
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
        console.log('ERROR SEARCH INTERPRETACIONES TEXTO ', error);
    }
}

function* addInterpretacionesTexto({ payload }: PayloadAction<_InterpretacionesTextoFormOutput>) : SagaIterator {
    try {
        const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
        const response: _ResponseApi = yield call(interpretacionesTextoRequest.add, payload);
        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Interpretación de texto agregada correctamente.',
                    type: 'success',
                }),
            );
            yield put(
                actions.administracion.catalogos.interpretacionesTextoActions.getSearchInterpretacionesTexto(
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
        console.log('ERROR ADD INTERPRETACIONES TEXTO ', error);
    }
}

function* updateInterpretacionesTexto({
    payload,
}: PayloadAction<_UpdateRequestCatalog<_InterpretacionesTextoFormOutput>>) : SagaIterator {
    try {
        const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
        const response: _ResponseApi = yield call(interpretacionesTextoRequest.update, {
            catalogItemId: payload.catalogItemId,
            ...interpretacionesTextoMapper.toApi(payload),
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
                actions.administracion.catalogos.interpretacionesTextoActions.getSearchInterpretacionesTexto(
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
        console.log('ERROR UPDATE INTERPRETACIONES TEXTO ', error);
    }
}

function* deleteInterpretacionesTexto({ payload }: PayloadAction<number>) : SagaIterator {
    try {
        const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
        const response: _ResponseApi = yield call(interpretacionesTextoRequest.delete, payload);
        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Interpretación de texto eliminada correctamente.',
                    type: 'success',
                }),
            );
            yield put(
                actions.administracion.catalogos.interpretacionesTextoActions.getSearchInterpretacionesTexto(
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
        console.log('ERROR DELETE INTERPRETACIONES TEXTO ', error);
    }
}

function* setUpdatetOrderColumns({ payload }: PayloadAction<_OrderColumnsRequest[]>) {
    try {
        yield call(interpretacionesTextoRequest.updatePreferences, payload);
    } catch (error) {
        console.log('ERROR UPDATE ORDERCOLUMNS INTERPRETACIONES TEXTO ', error);
    }
}

export function* watchInterpretacionesTextoSaga() {
    yield takeLatest(
        actions.administracion.catalogos.interpretacionesTextoActions.getCatalogDependencies.type,
        getCatalogDependencies(
            actions.administracion.catalogos.interpretacionesTextoActions.setCatalogDependencies,
        ),
    );
    yield takeLatest(
        actions.administracion.catalogos.interpretacionesTextoActions
            .getCatalogDependenciesValidation.type,
        getCatalogDependenciesValidation(
            actions.administracion.catalogos.interpretacionesTextoActions
                .setCatalogDependenciesValidation,
        ),
    );
    yield takeLatest(
        actions.administracion.catalogos.interpretacionesTextoActions.getCatalogs.type,
        getCatalogs,
    );
    yield takeLatest(
        actions.administracion.catalogos.interpretacionesTextoActions.getOrderColumns.type,
        getPreferences,
    );
    yield takeLatest(
        actions.administracion.catalogos.interpretacionesTextoActions.setUpdatetOrderColumns.type,
        setUpdatetOrderColumns,
    );
    yield takeLatest(
        actions.administracion.catalogos.interpretacionesTextoActions.getSearchInterpretacionesTexto
            .type,
        getSearchInterpretacionesTexto,
    );
    yield takeLatest(
        actions.administracion.catalogos.interpretacionesTextoActions.addInterpretacionesTexto.type,
        addInterpretacionesTexto,
    );
    yield takeLatest(
        actions.administracion.catalogos.interpretacionesTextoActions.updateInterpretacionesTexto
            .type,
        updateInterpretacionesTexto,
    );
    yield takeLatest(
        actions.administracion.catalogos.interpretacionesTextoActions.deleteInterpretacionesTexto
            .type,
        deleteInterpretacionesTexto,
    );
}
