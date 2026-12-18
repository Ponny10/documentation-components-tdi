import { call, put, takeLatest } from 'redux-saga/effects';
import type { PayloadAction } from '@reduxjs/toolkit';

import { actions } from 'store/slices';
import { consultaExternaBolsaMapper } from './consultaExternaBolsaMapper';
import { consultaExternaBolsaRequest } from './consultaExternaBolsaRequest';
import {
    getCatalogDependencies,
    getCatalogDependenciesValidation,
    getCatalogs,
} from 'store/sagas/administracion/catalogos/baseCatalog/sagaCatalog';
import type {
    _ConsultaExternaBolsaResponse,
    _ConsultaExternaBolsaSearchRequest,
} from 'models/consultaExterna/consultaExternaBolsa';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';

const showError = (message: string) =>
    actions.general.setToast({ id: Date.now(), message, type: 'error' });

function* getPreferences({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            consultaExternaBolsaRequest.getPreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.consultaExterna.consultaExternaBolsa.setOrderColumns(
                    consultaExternaBolsaMapper.fromApiOrderColumns(response.data),
                ),
            );
        } else {
            yield put(showError(response.errors[0].message));
        }
    } catch (error) {
        console.log('ERROR ORDERCOLUMNS CONSULTA EXTERNA BOLSA', error);
    }
}

function* getSearchConsultaExternaBolsa({
    payload,
}: PayloadAction<_ConsultaExternaBolsaSearchRequest>) {
    try {
        const response: _ResponseApi<_ResponseApiData<_ConsultaExternaBolsaResponse>> = yield call(
            consultaExternaBolsaRequest.search,
            payload,
        );
        if (response.success) {
            yield put(
                actions.consultaExterna.consultaExternaBolsa.getOrderColumns(
                    response.data.metadata.vista.id,
                ),
            );
            yield put(
                actions.consultaExterna.consultaExternaBolsa.setSearchConsultaExternaBolsa(
                    consultaExternaBolsaMapper.fromApi(response.data),
                ),
            );
        } else {
            yield put(showError(response.errors[0].message));
        }
    } catch (error) {
        console.log('ERROR SEARCH CONSULTA EXTERNA BOLSA', error);
    }
}

function* setUpdatetOrderColumns({ payload }: PayloadAction<_OrderColumnsRequest[]>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            consultaExternaBolsaRequest.updatePreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.consultaExterna.consultaExternaBolsa.getOrderColumns(payload[0].vistaId),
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
        console.log('ERROR UPDATE PREFERENCES CONSULTA EXTERNA BOLSA', error);
    }
}

export function* watchConsultaExternaBolsaSaga() {
    yield takeLatest(
        actions.consultaExterna.consultaExternaBolsa.getCatalogDependencies.type,
        getCatalogDependencies(actions.consultaExterna.consultaExternaBolsa.setCatalogDependencies),
    );
    yield takeLatest(
        actions.consultaExterna.consultaExternaBolsa.getCatalogDependenciesValidation.type,
        getCatalogDependenciesValidation(
            actions.consultaExterna.consultaExternaBolsa.setCatalogDependenciesValidation,
        ),
    );
    yield takeLatest(actions.consultaExterna.consultaExternaBolsa.getCatalogs.type, getCatalogs);
    yield takeLatest(
        actions.consultaExterna.consultaExternaBolsa.getOrderColumns.type,
        getPreferences,
    );
    yield takeLatest(
        actions.consultaExterna.consultaExternaBolsa.getSearchConsultaExternaBolsa.type,
        getSearchConsultaExternaBolsa,
    );
    yield takeLatest(
        actions.consultaExterna.consultaExternaBolsa.setUpdatetOrderColumns.type,
        setUpdatetOrderColumns,
    );
}
