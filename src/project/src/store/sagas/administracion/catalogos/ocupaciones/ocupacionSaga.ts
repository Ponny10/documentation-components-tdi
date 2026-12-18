import { call, put, select, takeLatest } from 'redux-saga/effects';
import type { PayloadAction } from '@reduxjs/toolkit';

import { actions } from 'store/slices';
import type { RootState } from 'store/index';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import { ocupacionesRequest } from './ocupacionesRequest';
import { ocupacionMapper } from './ocupacionesMapper';
import type { _Ocupacion, _OcupacionResponse } from 'models/administracion/catalogos/ocupaciones';
import type { _SchemaOcupacion } from 'pages/administracion/catalogos/ocupaciones/schemaOcupacion';
import { apiCall } from 'src/utils/sagaUtils';

const pagination = (state: RootState) =>
    state.administracion.catalogos.ocupacionReducer.response.data.info;

function* getPreferences({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            ocupacionesRequest.getPreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.ocupacionActions.setOrderColumns(
                    ocupacionMapper.fromApiOrderColumns(response.data),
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
        console.log('ERROR ORDERCOLUMNS OCUPACIÓN ', error);
    }
}

function* getSearchOcupacion({ payload }: PayloadAction<_RequestParamsSearch>) {
    try {
        const response: _ResponseApi<_ResponseApiData<_OcupacionResponse>> = yield call(
            ocupacionesRequest.search,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.ocupacionActions.getOrderColumns(
                    response.data.metadata.vista.id,
                ),
            );
            yield put(
                actions.administracion.catalogos.ocupacionActions.setSearchOcupacion(
                    ocupacionMapper.fromApi(response.data),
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
        console.log('ERROR EN SEARCH OCUPACIÓN ', error);
    }
}

function* addOcupacion({ payload }: PayloadAction<_SchemaOcupacion>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_OcupacionResponse> | null = yield* apiCall(
        ocupacionesRequest.add,
        ocupacionMapper.toApi(payload),
    );
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Ocupación agregado correctamente.',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.ocupacionActions.getSearchOcupacion({
                busqueda: '',
                page: currentPage,
                pageSize: pageSize,
            }),
        );
    }
}

function* updateOcupacion({ payload }: PayloadAction<_UpdateRequestCatalog<_SchemaOcupacion>>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_OcupacionResponse> | null = yield* apiCall(
        ocupacionesRequest.update,
        {
            catalogItemId: payload.catalogItemId,
            ...ocupacionMapper.toApi(payload),
        },
    );
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Ocupación actualizado correctamente.',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.ocupacionActions.getSearchOcupacion({
                busqueda: '',
                page: currentPage,
                pageSize: pageSize,
            }),
        );
    }
}

function* deleteOcupacion({ payload }: PayloadAction<number>) {
    try {
        const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
        const response: _ResponseApi<_Ocupacion> = yield call(ocupacionesRequest.delete, payload);
        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Ocupación eliminado correctamente.',
                    type: 'success',
                }),
            );
            yield put(
                actions.administracion.catalogos.ocupacionActions.getSearchOcupacion({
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
        console.log('FALLO AL ELIMINAR OCUPACIÓN ', error);
    }
}

function* setUpdatetOrderColumns({ payload }: PayloadAction<_OrderColumnsRequest[]>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            ocupacionesRequest.updatePreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.ocupacionActions.getOrderColumns(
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
        console.log('ERROR ACTUALIZAR PREFERENCIAS OCUPACIÓN', error);
    }
}

export function* watchOcupacionSagas() {
    yield takeLatest(
        actions.administracion.catalogos.ocupacionActions.getOrderColumns.type,
        getPreferences,
    );
    yield takeLatest(
        actions.administracion.catalogos.ocupacionActions.getSearchOcupacion.type,
        getSearchOcupacion,
    );
    yield takeLatest(
        actions.administracion.catalogos.ocupacionActions.addOcupacion.type,
        addOcupacion,
    );
    yield takeLatest(
        actions.administracion.catalogos.ocupacionActions.updateOcupacion.type,
        updateOcupacion,
    );
    yield takeLatest(
        actions.administracion.catalogos.ocupacionActions.deleteOcupacion.type,
        deleteOcupacion,
    );
    yield takeLatest(
        actions.administracion.catalogos.ocupacionActions.setUpdatetOrderColumns.type,
        setUpdatetOrderColumns,
    );
}
