import type { SagaIterator } from 'redux-saga';
import { call, put, select, takeLatest } from 'redux-saga/effects';
import type { PayloadAction } from '@reduxjs/toolkit';

import { actions } from 'store/slices';
import type { RootState } from 'store/index';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import { controlCodigoRequest } from './controlCodigoRequest';
import { controlCodigoMapper } from './controlCodigoMapper';
import type { _ControlCodigoResponse } from 'models/administracion/catalogos/controlCodigo';
import type { _SchemaControlCodigo } from 'pages/controlDeCalidad/controles/schemaControlCodigo';

const pagination = (state: RootState) =>
    state.administracion.catalogos.controlCodigoReducer.response.data.info;

function* getPreferences({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            controlCodigoRequest.getPreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.controlCodigoActions.setOrderColumns(
                    controlCodigoMapper.fromApiOrderColumns(response.data),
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
        console.log('ERROR ORDERCOLUMNS PRUEBAS ', error);
    }
}

function* getSearchControlCodigo({ payload }: PayloadAction<_RequestParamsSearch>) {
    try {
        const response: _ResponseApi<_ResponseApiData<_ControlCodigoResponse>> = yield call(
            controlCodigoRequest.search,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.controlCodigoActions.getOrderColumns(
                    response.data.metadata.vista.id,
                ),
            );
            yield put(
                actions.administracion.catalogos.controlCodigoActions.setSearchControlCodigo(
                    controlCodigoMapper.fromApi(response.data),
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
        console.log('ERROR EN SEARCH PRUEBAS ', error);
    }
}

function* addControlCodigo({ payload }: PayloadAction<_SchemaControlCodigo>): SagaIterator {
    try {
        const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
        const response: _ResponseApi = yield call(
            controlCodigoRequest.add,
            controlCodigoMapper.toApi(payload),
        );
        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Prueba agregada correctamente.',
                    type: 'success',
                }),
            );
            yield put(
                actions.administracion.catalogos.controlCodigoActions.getSearchControlCodigo({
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
        console.log('ERROR AL AGREGAR PRUEBA ', error);
    }
}

function* updateControlCodigo({
    payload,
}: PayloadAction<_UpdateRequestCatalog<_SchemaControlCodigo>>): SagaIterator {
    try {
        const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
        const response: _ResponseApi = yield call(controlCodigoRequest.update, {
            catalogItemId: payload.catalogItemId,
            ...controlCodigoMapper.toApi(payload),
        });
        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Prueba actualizada correctamente.',
                    type: 'success',
                }),
            );
            yield put(
                actions.administracion.catalogos.controlCodigoActions.getSearchControlCodigo({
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
        console.log('ERROR AL ACTUALIZAR PRUEBA ', error);
    }
}

function* deleteControlCodigo({ payload }: PayloadAction<number>): SagaIterator {
    try {
        const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
        const currentResults: ReturnType<typeof controlCodigoResults> =
            yield select(controlCodigoResults);
        const response: _ResponseApi = yield call(controlCodigoRequest.delete, payload);
        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Prueba eliminada correctamente.',
                    type: 'success',
                }),
            );
            const parentId =
                currentResults.find((value) => value.codigoId === payload)?.controlFk ??
                currentResults[0]?.controlFk;
            if (parentId) {
                yield put(
                    actions.administracion.catalogos.controlCodigoActions.getSearchControlCodigo({
                        busqueda: '',
                        page: currentPage,
                        pageSize,
                    }),
                );
            }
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
        console.log('ERROR AL ELIMINAR PRUEBA ', error);
    }
}

function* setUpdatetOrderColumns({ payload }: PayloadAction<_OrderColumnsRequest[]>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            controlCodigoRequest.updatePreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.controlCodigoActions.getOrderColumns(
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
        console.log('ERROR PREFERENCIAS PRUEBAS ', error);
    }
}

const controlCodigoResults = (state: RootState) =>
    state.administracion.catalogos.controlCodigoReducer.response.data.results ?? [];

export function* watchControlCodigoSagas() {
    yield takeLatest(
        actions.administracion.catalogos.controlCodigoActions.getOrderColumns.type,
        getPreferences,
    );
    yield takeLatest(
        actions.administracion.catalogos.controlCodigoActions.getSearchControlCodigo.type,
        getSearchControlCodigo,
    );
    yield takeLatest(
        actions.administracion.catalogos.controlCodigoActions.addControlCodigo.type,
        addControlCodigo,
    );
    yield takeLatest(
        actions.administracion.catalogos.controlCodigoActions.updateControlCodigo.type,
        updateControlCodigo,
    );
    yield takeLatest(
        actions.administracion.catalogos.controlCodigoActions.deleteControlCodigo.type,
        deleteControlCodigo,
    );
    yield takeLatest(
        actions.administracion.catalogos.controlCodigoActions.setUpdatetOrderColumns.type,
        setUpdatetOrderColumns,
    );
}
