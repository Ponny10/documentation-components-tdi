import type { PayloadAction } from '@reduxjs/toolkit';
import { call, put, takeLatest } from 'redux-saga/effects';

import type {
    _AlmacenBolsaSearchParams,
    _AlmacenBolsaSearchResponse,
} from 'models/bancoDeSangre/almacenBolsas';
import { actions } from 'store/slices';
import {
    getCatalogDependencies,
    getCatalogDependenciesValidation,
    getCatalogs,
} from 'store/sagas/administracion/catalogos/baseCatalog/sagaCatalog';
import { descarteBolsasAlmacenRequest } from './descarteBolsasAlmacenRequest';

function* search({ payload }: PayloadAction<_AlmacenBolsaSearchParams>) {
    try {
        const response: _ResponseApi<_AlmacenBolsaSearchResponse> = yield call(
            descarteBolsasAlmacenRequest.search,
            payload,
        );

        if (response.success) {
            yield put(actions.bancoDeSangre.descarteBolsasAlmacen.setSearch(response.data));
        } else {
            const message = response.errors[0]?.message ?? 'No fue posible obtener las bolsas.';
            yield put(actions.bancoDeSangre.descarteBolsasAlmacen.searchFailed(message));
        }
    } catch {
        yield put(
            actions.bancoDeSangre.descarteBolsasAlmacen.searchFailed(
                'No fue posible obtener las bolsas.',
            ),
        );
    }
}

function* getMotivosSalida() {
    try {
        const response: _ResponseApi<_ItemCatalog[]> = yield call(
            descarteBolsasAlmacenRequest.getMotivosRechazo,
        );
        if (response.success) {
            yield put(actions.bancoDeSangre.descarteBolsasAlmacen.setMotivosSalida(response.data));
        }
    } catch {
        yield put(actions.bancoDeSangre.descarteBolsasAlmacen.setMotivosSalida([]));
    }
}

export function* watchDescarteBolsasAlmacenSaga() {
    yield takeLatest(
        actions.bancoDeSangre.descarteBolsasAlmacen.getCatalogDependencies.type,
        getCatalogDependencies(actions.bancoDeSangre.descarteBolsasAlmacen.setCatalogDependencies),
    );
    yield takeLatest(
        actions.bancoDeSangre.descarteBolsasAlmacen.getCatalogDependenciesValidation.type,
        getCatalogDependenciesValidation(
            actions.bancoDeSangre.descarteBolsasAlmacen.setCatalogDependenciesValidation,
        ),
    );
    yield takeLatest(actions.bancoDeSangre.descarteBolsasAlmacen.getCatalogs.type, getCatalogs);
    yield takeLatest(actions.bancoDeSangre.descarteBolsasAlmacen.search.type, search);
    yield takeLatest(
        actions.bancoDeSangre.descarteBolsasAlmacen.getMotivosSalida.type,
        getMotivosSalida,
    );
}
