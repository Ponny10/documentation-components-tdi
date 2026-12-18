import { call, put, takeLatest } from 'redux-saga/effects';
import type { PayloadAction } from '@reduxjs/toolkit';

import { actions } from 'store/slices';
import { consultaExternaIngresoMapper } from './consultaExternaIngresoMapper';
import { consultaExternaIngresoRequest } from './consultaExternaIngresoRequest';
import {
    getCatalogDependencies,
    getCatalogDependenciesValidation,
    getCatalogs,
} from 'store/sagas/administracion/catalogos/baseCatalog/sagaCatalog';
import type {
    _ConsultaExternaIngresoResponse,
    _ConsultaExternaIngresoSearchRequest,
} from 'models/consultaExterna/consultaExternaIngreso';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';

const showError = (message: string) =>
    actions.general.setToast({ id: Date.now(), message, type: 'error' });

function* getPreferences({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            consultaExternaIngresoRequest.getPreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.consultaExterna.consultaExternaIngreso.setOrderColumns(
                    consultaExternaIngresoMapper.fromApiOrderColumns(response.data),
                ),
            );
        } else {
            yield put(showError(response.errors[0].message));
        }
    } catch (error) {
        console.log('ERROR ORDERCOLUMNS CONSULTA EXTERNA INGRESO', error);
    }
}

function* getSearchConsultaExternaIngreso({
    payload,
}: PayloadAction<_ConsultaExternaIngresoSearchRequest>) {
    try {
        const response: _ResponseApi<_ResponseApiData<_ConsultaExternaIngresoResponse>> =
            yield call(consultaExternaIngresoRequest.search, payload);
        if (response.success) {
            yield put(
                actions.consultaExterna.consultaExternaIngreso.getOrderColumns(
                    response.data.metadata.vista.id,
                ),
            );
            yield put(
                actions.consultaExterna.consultaExternaIngreso.setSearchConsultaExternaIngreso(
                    consultaExternaIngresoMapper.fromApi(response.data),
                ),
            );
        } else {
            yield put(showError(response.errors[0].message));
        }
    } catch (error) {
        console.log('ERROR SEARCH CONSULTA EXTERNA INGRESO', error);
    }
}

function* setUpdatetOrderColumns({ payload }: PayloadAction<_OrderColumnsRequest[]>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            consultaExternaIngresoRequest.updatePreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.consultaExterna.consultaExternaIngreso.getOrderColumns(payload[0].vistaId),
            );
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Preferencias de columnas actualizadas',
                    type: 'success',
                }),
            );
        } else {
            yield put(showError(response.errors[0].message));
        }
    } catch (error) {
        console.log('ERROR UPDATE PREFERENCES CONSULTA EXTERNA INGRESO', error);
    }
}

export function* watchConsultaExternaIngresoSaga() {
    yield takeLatest(
        actions.consultaExterna.consultaExternaIngreso.getCatalogDependencies.type,
        getCatalogDependencies(
            actions.consultaExterna.consultaExternaIngreso.setCatalogDependencies,
        ),
    );
    yield takeLatest(
        actions.consultaExterna.consultaExternaIngreso.getCatalogDependenciesValidation.type,
        getCatalogDependenciesValidation(
            actions.consultaExterna.consultaExternaIngreso.setCatalogDependenciesValidation,
        ),
    );
    yield takeLatest(actions.consultaExterna.consultaExternaIngreso.getCatalogs.type, getCatalogs);
    yield takeLatest(
        actions.consultaExterna.consultaExternaIngreso.getOrderColumns.type,
        getPreferences,
    );
    yield takeLatest(
        actions.consultaExterna.consultaExternaIngreso.getSearchConsultaExternaIngreso.type,
        getSearchConsultaExternaIngreso,
    );
    yield takeLatest(
        actions.consultaExterna.consultaExternaIngreso.setUpdatetOrderColumns.type,
        setUpdatetOrderColumns,
    );
}
