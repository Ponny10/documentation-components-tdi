import { call, put, select, takeLatest } from 'redux-saga/effects';
import type { PayloadAction } from '@reduxjs/toolkit';

import { actions } from 'store/slices';
import type { RootState } from 'store/index';
import type {
    _Indicacion,
    _IndicacionResponse,
} from 'models/administracion/catalogos/indicaciones';
import { indicacionRequest } from './indicacionRequest';
import type { _SchemaIndicacion } from 'pages/administracion/catalogos/indicacion/schemaIndicacion';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import { indicacionMapper } from './indicacionMapper';
import { apiCall } from 'src/utils/sagaUtils';
const pagination = (state: RootState) =>
    state.administracion.catalogos.indicacionReducer.response.data.info;

function* getPreferences({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            indicacionRequest.getPreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.indicacionActions.setOrderColumns(
                    indicacionMapper.fromApiOrderColumns(response.data),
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
        console.log('ERROR ORDERCOLUMNS INDICACIÓN ', error);
    }
}

function* getSearchIndicacion({ payload }: PayloadAction<_RequestParamsSearch>) {
    try {
        const response: _ResponseApi<_ResponseApiData<_IndicacionResponse>> = yield call(
            indicacionRequest.search,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.indicacionActions.getOrderColumns(
                    response.data.metadata.vista.id,
                ),
            );
            yield put(
                actions.administracion.catalogos.indicacionActions.setSearchIndicacion(
                    indicacionMapper.fromApi(response.data),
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
        console.log('ERROR EN SEARCH INDICACIÓN ', error);
    }
}

function* addIndicacion({ payload }: PayloadAction<_SchemaIndicacion>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_IndicacionResponse> | null = yield* apiCall(
        indicacionRequest.add,
        indicacionMapper.toApi(payload),
    );
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Indicación agregado correctamente.',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.indicacionActions.getSearchIndicacion({
                busqueda: '',
                page: currentPage,
                pageSize: pageSize,
            }),
        );
    }
}

function* updateIndicacion({ payload }: PayloadAction<_UpdateRequestCatalog<_SchemaIndicacion>>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_IndicacionResponse> | null = yield* apiCall(
        indicacionRequest.update,
        {
            catalogItemId: payload.catalogItemId,
            ...indicacionMapper.toApi(payload),
        },
    );
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Indicación actualizado correctamente.',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.indicacionActions.getSearchIndicacion({
                busqueda: '',
                page: currentPage,
                pageSize: pageSize,
            }),
        );
    }
}

function* deleteIndicacion({ payload }: PayloadAction<number>) {
    try {
        const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
        const response: _ResponseApi<_IndicacionResponse> = yield call(
            indicacionRequest.delete,
            payload,
        );
        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Indicación eliminado correctamente.',
                    type: 'success',
                }),
            );
            yield put(
                actions.administracion.catalogos.indicacionActions.getSearchIndicacion({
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
        console.log('FALLO AL ELIMINAR INDICACIÓN ', error);
    }
}

function* setUpdatetOrderColumns({ payload }: PayloadAction<_OrderColumnsRequest[]>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            indicacionRequest.updatePreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.indicacionActions.getOrderColumns(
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
        console.log('ERROR ACTUALIZAR PREFERENCIAS INDICACIÓN ', error);
    }
}

export function* watchIndicacionSagas() {
    yield takeLatest(
        actions.administracion.catalogos.indicacionActions.getOrderColumns.type,
        getPreferences,
    );
    yield takeLatest(
        actions.administracion.catalogos.indicacionActions.getSearchIndicacion.type,
        getSearchIndicacion,
    );
    yield takeLatest(
        actions.administracion.catalogos.indicacionActions.addIndicacion.type,
        addIndicacion,
    );
    yield takeLatest(
        actions.administracion.catalogos.indicacionActions.updateIndicacion.type,
        updateIndicacion,
    );
    yield takeLatest(
        actions.administracion.catalogos.indicacionActions.deleteIndicacion.type,
        deleteIndicacion,
    );
    yield takeLatest(
        actions.administracion.catalogos.indicacionActions.setUpdatetOrderColumns.type,
        setUpdatetOrderColumns,
    );
}
