import type { PayloadAction } from '@reduxjs/toolkit';
import { call, put, select, takeLatest } from 'redux-saga/effects';

import { actions } from 'store/slices';
import { apiCall } from 'src/utils/sagaUtils';
import { cuentaAccesoMapper } from './cuentaAccesoMapper';
import { cuentaAccesoRequest } from './cuentaAccesoRequest';
import {
    getCatalogDependencies,
    getCatalogDependenciesValidation,
    getCatalogs,
} from 'store/sagas/administracion/catalogos/baseCatalog/sagaCatalog';
import type { _CuentaAcceso, _CuentaAccesoResponse } from 'models/seguridad/cuentaAcceso';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import type { _SchemaCuentaAcceso } from 'pages/seguridad/cuentaAcceso/schemaCuentaAcceso';
import type { RootState } from 'store/index';

const pagination = (state: RootState) => state.seguridad.cuentaAcceso.response.data.info;

function* getPreferences({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            cuentaAccesoRequest.getPreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.seguridad.cuentaAcceso.setOrderColumns(
                    cuentaAccesoMapper.fromApiOrderColumns(response.data),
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
        console.log('ERROR ORDERCOLUMNS ALMACEN ', error);
    }
}

function* getSearchCuentaAcceso({ payload }: PayloadAction<_RequestParamsSearch>) {
    try {
        const response: _ResponseApi<_ResponseApiData<_CuentaAccesoResponse>> = yield call(
            cuentaAccesoRequest.search,
            payload,
        );
        if (response.success) {
            yield put(
                actions.seguridad.cuentaAcceso.getOrderColumns(response.data.metadata.vista.id),
            );
            yield put(
                actions.seguridad.cuentaAcceso.setSearchCuentaAcceso(
                    cuentaAccesoMapper.fromApi(response.data),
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
        console.log('ERROR SEARCH ALMACEN ', error);
    }
}

function* addCuentaAcceso({
    payload,
}: PayloadAction<_SchemaCuentaAcceso & { motivoRegistroManual: string }>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_CuentaAccesoResponse> | null = yield* apiCall(
        cuentaAccesoRequest.add,
        payload,
    );

    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Cuenta acceso agregado correctamente',
                type: 'success',
            }),
        );
        yield put(
            actions.seguridad.cuentaAcceso.getSearchCuentaAcceso({
                busqueda: '',
                page: currentPage,
                pageSize,
            }),
        );
    }
}

function* updateCuentaAcceso({
    payload,
}: PayloadAction<_UpdateRequestCatalog<_SchemaCuentaAcceso>>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_CuentaAccesoResponse> | null = yield* apiCall(
        cuentaAccesoRequest.update,
        payload,
    );
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Cuenta acceso actualizado correctamente',
                type: 'success',
            }),
        );
        yield put(
            actions.seguridad.cuentaAcceso.getSearchCuentaAcceso({
                busqueda: '',
                page: currentPage,
                pageSize,
            }),
        );
    }
}

function* deleteCuentaAcceso({ payload }: PayloadAction<number>) {
    try {
        const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
        const response: _ResponseApi<_CuentaAcceso> = yield call(
            cuentaAccesoRequest.delete,
            payload,
        );
        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Cuenta acceso eliminado correctamente',
                    type: 'success',
                }),
            );
            yield put(
                actions.seguridad.cuentaAcceso.getSearchCuentaAcceso({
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
        console.log('ERROR DELETE Cuenta acceso ', error);
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Error al desactivar cuenta de acceso',
                type: 'error',
            }),
        );
    }
}

function* setUpdatetOrderColumns({ payload }: PayloadAction<_OrderColumnsRequest[]>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            cuentaAccesoRequest.updatePreferences,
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
                actions.seguridad.cuentaAcceso.getSearchCuentaAcceso({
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
        console.log('ERROR UPDATE PREFERENCES ', error);
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Error al actualizar las preferencias',
                type: 'error',
            }),
        );
    }
}

export function* watchCuentaAccesoSaga() {
    yield takeLatest(
        actions.seguridad.cuentaAcceso.getCatalogDependencies.type,
        getCatalogDependencies(actions.seguridad.cuentaAcceso.setCatalogDependencies),
    );
    yield takeLatest(
        actions.seguridad.cuentaAcceso.getCatalogDependenciesValidation.type,
        getCatalogDependenciesValidation(
            actions.seguridad.cuentaAcceso.setCatalogDependenciesValidation,
        ),
    );
    yield takeLatest(actions.seguridad.cuentaAcceso.getCatalogs.type, getCatalogs);
    yield takeLatest(actions.seguridad.cuentaAcceso.getOrderColumns.type, getPreferences);
    yield takeLatest(
        actions.seguridad.cuentaAcceso.getSearchCuentaAcceso.type,
        getSearchCuentaAcceso,
    );
    yield takeLatest(actions.seguridad.cuentaAcceso.addCuentaAcceso.type, addCuentaAcceso);
    yield takeLatest(actions.seguridad.cuentaAcceso.updateCuentaAcceso.type, updateCuentaAcceso);
    yield takeLatest(actions.seguridad.cuentaAcceso.deleteCuentaAcceso.type, deleteCuentaAcceso);
    yield takeLatest(
        actions.seguridad.cuentaAcceso.setUpdatetOrderColumns.type,
        setUpdatetOrderColumns,
    );
}
