import { call, put, select, takeLatest } from 'redux-saga/effects';
import type { PayloadAction } from '@reduxjs/toolkit';

import { actions } from 'store/slices';
import type { RootState } from 'store/index';
import { analitoMapper } from './analitoMapper';
import { analitoRequest } from './analitoRequest';
import {
    getCatalogDependencies,
    getCatalogDependenciesValidation,
    getCatalogs,
} from '../baseCatalog/sagaCatalog';
import type {
    _Analito,
    _AnalitoByIdForEstudio,
    _AnalitoRequest,
    _AnalitoResponse,
} from 'models/administracion/catalogos/analito';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import type { _SchemaAnalito } from 'pages/administracion/catalogos/analito/schemaAnalito';
import { apiCall } from 'src/utils/sagaUtils';

const pagination = (state: RootState) =>
    state.administracion.catalogos.analitoReducer.response.data.info;

function* getPreferences({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            analitoRequest.getPreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.analitoActions.setOrderColumns(
                    analitoMapper.fromApiOrderColumns(response.data),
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
        console.log('ERROR ORDERCOLUMNS ANALITO ', error);
    }
}

function* getSearchAnalito({ payload }: PayloadAction<_RequestParamsSearch>) {
    try {
        const response: _ResponseApi<_ResponseApiData<_Analito>> = yield call(
            analitoRequest.search,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.analitoActions.getOrderColumns(
                    response.data.metadata.vista.id,
                ),
            );
            yield put(
                actions.administracion.catalogos.analitoActions.setSearchAnalito(response.data),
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
        console.log('ERROR EN SEARCH ANALITO ', error);
    }
}

function* addAnalito({ payload }: PayloadAction<_SchemaAnalito>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_AnalitoResponse> | null = yield* apiCall(
        analitoRequest.add,
        payload,
    );
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Analito agregado correctamente.',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.analitoActions.getSearchAnalito({
                busqueda: '',
                page: currentPage,
                pageSize: pageSize,
            }),
        );
    }
}

function* updateAnalito({ payload }: PayloadAction<_UpdateRequestCatalog<_SchemaAnalito>>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_AnalitoResponse> | null = yield* apiCall(
        analitoRequest.update,
        payload,
    );
    if (response) {
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Analito actualizado correctamente.',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.analitoActions.getSearchAnalito({
                busqueda: '',
                page: currentPage,
                pageSize: pageSize,
            }),
        );
    }
}

function* deleteAnalito({ payload }: PayloadAction<number>) {
    try {
        const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
        const response: _ResponseApi<_Analito> = yield call(analitoRequest.delete, payload);
        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Analito eliminado correctamente.',
                    type: 'success',
                }),
            );
            yield put(
                actions.administracion.catalogos.analitoActions.getSearchAnalito({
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
        console.log('FALLO AL ELIMINAR ANALITO ', error);
    }
}

function* setUpdatetOrderColumns({ payload }: PayloadAction<_OrderColumnsRequest[]>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            analitoRequest.updatePreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.analitoActions.getOrderColumns(payload[0].vistaId),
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
        console.log('ERROR ACTUALIZAR PREFERENCIAS ANALITO', error);
    }
}

function* getEstudioAnalitosById({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_ResponseApiData<_AnalitoByIdForEstudio>> = yield call(
            analitoRequest.getEstudioAnalitosById,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.estudioActions.setEstudioAnalitosById(
                    response.data.data.results,
                ),
            );

            yield put(actions.administracion.catalogos.estudioActions.loadAllAnalitosReglas());
        } else {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'No se pudieron cargar los analitos del estudio.',
                    type: 'error',
                }),
            );
        }
    } catch (error) {
        console.log('ERROR AL OBTENER ANALITOS POR ESTUDIO ID ', error);
    }
}

export function* watchAnalitoSagas() {
    yield takeLatest(
        actions.administracion.catalogos.analitoActions.getCatalogDependencies.type,
        getCatalogDependencies(
            actions.administracion.catalogos.analitoActions.setCatalogDependencies,
        ),
    );
    yield takeLatest(
        actions.administracion.catalogos.analitoActions.getCatalogDependenciesValidation.type,
        getCatalogDependenciesValidation(
            actions.administracion.catalogos.analitoActions.setCatalogDependenciesValidation,
        ),
    );
    yield takeLatest(actions.administracion.catalogos.analitoActions.getCatalogs.type, getCatalogs);
    yield takeLatest(
        actions.administracion.catalogos.analitoActions.getOrderColumns.type,
        getPreferences,
    );
    yield takeLatest(
        actions.administracion.catalogos.analitoActions.setUpdatetOrderColumns.type,
        setUpdatetOrderColumns,
    );
    yield takeLatest(
        actions.administracion.catalogos.analitoActions.getSearchAnalito.type,
        getSearchAnalito,
    );
    yield takeLatest(actions.administracion.catalogos.analitoActions.addAnalito.type, addAnalito);
    yield takeLatest(
        actions.administracion.catalogos.analitoActions.updateAnalito.type,
        updateAnalito,
    );
    yield takeLatest(
        actions.administracion.catalogos.analitoActions.deleteAnalito.type,
        deleteAnalito,
    );
    yield takeLatest(
        actions.administracion.catalogos.estudioActions.getEstudioAnalitosById.type,
        getEstudioAnalitosById,
    );
}
