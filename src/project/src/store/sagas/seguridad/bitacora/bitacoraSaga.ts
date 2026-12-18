import type { PayloadAction } from '@reduxjs/toolkit';
import { call, put, takeLatest } from 'redux-saga/effects';

import { actions } from 'store/slices';
import { bitacoraMapper } from './bitacoraMapper';
import { bitacoraRequest, genericRequest } from './bitacoraRequest';
import {
    getCatalogDependencies,
    getCatalogDependenciesValidation,
    getCatalogs,
} from 'store/sagas/administracion/catalogos/baseCatalog/sagaCatalog';
import type { _BitacoraDetalleResponse, _BitacoraResponse } from 'models/seguridad/bitacora';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';

function* getPreferences({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            genericRequest.getPreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.seguridad.bitacora.setOrderColumns(
                    bitacoraMapper.fromApiOrderColumns(response.data),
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
        console.log('ERROR ORDERCOLUMNS ANTICOAGULANTE ', error);
    }
}

function* getSearchBitacora({ payload }: PayloadAction<_RequestParamsSearch>) {
    try {
        const response: _ResponseApi<_ResponseApiData<_BitacoraResponse>> = yield call(
            bitacoraRequest.getBitacora,
            { ...payload },
        );
        if (response.success) {
            yield put(actions.seguridad.bitacora.getOrderColumns(response.data.metadata.vista.id));
            yield put(
                actions.seguridad.bitacora.setSearchBitacora(bitacoraMapper.fromApi(response.data)),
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
        console.log('ERROR EN SEARCH BITACORA ', error);
    }
}

function* getBitacoraDetalle({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_BitacoraDetalleResponse> = yield call(
            bitacoraRequest.getBitacoraDetalle,
            payload,
        );
        if (response.success) {
            yield put(
                actions.seguridad.bitacora.setBitacoraDetalle(
                    bitacoraMapper.fromApiDetalle(response.data),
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
        console.log('ERROR EN SEARCH BITACORA ', error);
    }
}

function* setUpdatetOrderColumns({ payload }: PayloadAction<_OrderColumnsRequest[]>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            genericRequest.updatePreferences,
            payload,
        );
        if (response.success) {
            yield put(actions.seguridad.bitacora.getOrderColumns(payload[0].vistaId));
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
        console.log('ERROR ACTUALIZAR PREFERENCIAS ', error);
    }
}

export function* watchBitacoraSagas() {
    yield takeLatest(
        actions.seguridad.bitacora.getCatalogDependencies.type,
        getCatalogDependencies(actions.seguridad.bitacora.setCatalogDependencies),
    );
    yield takeLatest(
        actions.seguridad.bitacora.getCatalogDependenciesValidation.type,
        getCatalogDependenciesValidation(
            actions.seguridad.bitacora.setCatalogDependenciesValidation,
        ),
    );
    yield takeLatest(actions.seguridad.bitacora.getCatalogs.type, getCatalogs);
    yield takeLatest(actions.seguridad.bitacora.getOrderColumns.type, getPreferences);
    yield takeLatest(
        actions.seguridad.bitacora.setUpdatetOrderColumns.type,
        setUpdatetOrderColumns,
    );
    yield takeLatest(actions.seguridad.bitacora.getSearchBitacora.type, getSearchBitacora);
    yield takeLatest(actions.seguridad.bitacora.getBitacoraDetalle.type, getBitacoraDetalle);
}
