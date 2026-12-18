import { call, put, takeLatest } from 'redux-saga/effects';
import type { PayloadAction } from '@reduxjs/toolkit';

import { actions } from 'store/slices';
import { consultaExternaDonadorMapper } from './consultaExternaDonadorMapper';
import { consultaExternaDonadorRequest } from './consultaExternaDonadorRequest';
import {
    getCatalogDependencies,
    getCatalogDependenciesValidation,
    getCatalogs,
} from 'store/sagas/administracion/catalogos/baseCatalog/sagaCatalog';
import type {
    _ConsultaExternaDonadorResponse,
    _ConsultaExternaDonadorSearchRequest,
} from 'models/consultaExterna/consultaExternaDonador';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';

const showError = (message: string) =>
    actions.general.setToast({ id: Date.now(), message, type: 'error' });

function* getPreferences({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            consultaExternaDonadorRequest.getPreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.consultaExterna.consultaExternaDonador.setOrderColumns(
                    consultaExternaDonadorMapper.fromApiOrderColumns(response.data),
                ),
            );
        } else {
            yield put(showError(response.errors[0].message));
        }
    } catch (error) {
        console.log('ERROR ORDERCOLUMNS CONSULTA EXTERNA DONADOR', error);
    }
}

function* getSearchConsultaExternaDonador({
    payload,
}: PayloadAction<_ConsultaExternaDonadorSearchRequest>) {
    try {
        const response: _ResponseApi<_ResponseApiData<_ConsultaExternaDonadorResponse>> =
            yield call(consultaExternaDonadorRequest.search, payload);
        if (response.success) {
            yield put(
                actions.consultaExterna.consultaExternaDonador.getOrderColumns(
                    response.data.metadata.vista.id,
                ),
            );
            yield put(
                actions.consultaExterna.consultaExternaDonador.setSearchConsultaExternaDonador(
                    consultaExternaDonadorMapper.fromApi(response.data),
                ),
            );
        } else {
            yield put(showError(response.errors[0].message));
        }
    } catch (error) {
        console.log('ERROR SEARCH CONSULTA EXTERNA DONADOR', error);
    }
}

function* setUpdatetOrderColumns({ payload }: PayloadAction<_OrderColumnsRequest[]>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            consultaExternaDonadorRequest.updatePreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.consultaExterna.consultaExternaDonador.getOrderColumns(payload[0].vistaId),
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
        console.log('ERROR UPDATE PREFERENCES CONSULTA EXTERNA DONADOR', error);
    }
}

export function* watchConsultaExternaDonadorSaga() {
    yield takeLatest(
        actions.consultaExterna.consultaExternaDonador.getCatalogDependencies.type,
        getCatalogDependencies(
            actions.consultaExterna.consultaExternaDonador.setCatalogDependencies,
        ),
    );
    yield takeLatest(
        actions.consultaExterna.consultaExternaDonador.getCatalogDependenciesValidation.type,
        getCatalogDependenciesValidation(
            actions.consultaExterna.consultaExternaDonador.setCatalogDependenciesValidation,
        ),
    );
    yield takeLatest(actions.consultaExterna.consultaExternaDonador.getCatalogs.type, getCatalogs);
    yield takeLatest(
        actions.consultaExterna.consultaExternaDonador.getOrderColumns.type,
        getPreferences,
    );
    yield takeLatest(
        actions.consultaExterna.consultaExternaDonador.getSearchConsultaExternaDonador.type,
        getSearchConsultaExternaDonador,
    );
    yield takeLatest(
        actions.consultaExterna.consultaExternaDonador.setUpdatetOrderColumns.type,
        setUpdatetOrderColumns,
    );
}
