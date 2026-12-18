import { call, put, select, takeLatest } from 'redux-saga/effects';
import type { PayloadAction } from '@reduxjs/toolkit';

import { actions } from 'store/slices';
import { configuracionMapper } from './configuracionMapper';
import { configuracionRequest } from './configuracionRequest';
import type {
    _Configuracion,
    _ConfiguracionResponse,
} from 'models/administracion/catalogos/configuracion';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import type { _SchemaConfiguracion } from 'pages/administracion/catalogos/configuracion/schemaConfiguracion';
import type { RootState } from 'store/index';
import { apiCall } from 'src/utils/sagaUtils';

const pagination = (state: RootState) =>
    state.administracion.catalogos.configuracionReducer.response.data.info;

function* getPreferences({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            configuracionRequest.getPreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.configuracionActions.setOrderColumns(
                    configuracionMapper.fromApiOrderColumns(response.data),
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
        console.log('ERROR ORDERCOLUMNS CONFIGURACION ', error);
    }
}

function* getSearchConfiguracion({ payload }: PayloadAction<_RequestParamsSearch>) {
    try {
        const response: _ResponseApi<_ResponseApiData<_ConfiguracionResponse>> = yield call(
            configuracionRequest.search,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.configuracionActions.getOrderColumns(
                    response.data.metadata.vista.id,
                ),
            );
            yield put(
                actions.administracion.catalogos.configuracionActions.setSearchConfiguracion(
                    configuracionMapper.fromApi(response.data),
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
        console.log('ERROR SEARCH CONFIGURACION ', error);
    }
}

function* updateConfiguracion({
    payload,
}: PayloadAction<_UpdateRequestCatalog<_SchemaConfiguracion>>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_ConfiguracionResponse> | null = yield* apiCall(
        configuracionRequest.update,
        payload,
    );
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Configuracion actualizada correctamente',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.configuracionActions.getSearchConfiguracion({
                busqueda: '',
                page: currentPage,
                pageSize,
            }),
        );
    }
}

function* setUpdatetOrderColumns({ payload }: PayloadAction<_OrderColumnsRequest[]>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            configuracionRequest.updatePreferences,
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
                actions.administracion.catalogos.configuracionActions.getSearchConfiguracion({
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
        console.log('ERROR UPDATE PREFERENCES CONFIGURACION ', error);
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Error al actualizar las preferencias',
                type: 'error',
            }),
        );
    }
}

export function* watchConfiguracionSagas() {
    yield takeLatest(
        actions.administracion.catalogos.configuracionActions.getOrderColumns.type,
        getPreferences,
    );
    yield takeLatest(
        actions.administracion.catalogos.configuracionActions.getSearchConfiguracion.type,
        getSearchConfiguracion,
    );
    yield takeLatest(
        actions.administracion.catalogos.configuracionActions.updateConfiguracion.type,
        updateConfiguracion,
    );
    yield takeLatest(
        actions.administracion.catalogos.configuracionActions.setUpdatetOrderColumns.type,
        setUpdatetOrderColumns,
    );
}
