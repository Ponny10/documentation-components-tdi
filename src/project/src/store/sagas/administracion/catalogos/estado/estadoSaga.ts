import { put, select, takeLatest } from 'redux-saga/effects';
import { type PayloadAction } from '@reduxjs/toolkit';

import { actions } from 'store/slices';
import type { RootState } from 'store/index';
import { estadoMapper } from './estadoMapper';
import { estadoRequest } from './estadoRequest';
import {
    getCatalogDependencies,
    getCatalogDependenciesValidation,
    getCatalogs,
} from '../baseCatalog/sagaCatalog';
import type {
    _Estado,
    _EstadoResponse,
    _StateRequestParamsSearch,
} from 'models/administracion/catalogos/estado';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import type { _SchemaEstado } from 'pages/administracion/catalogos/estado/schemaEstado';
import { apiCall } from 'src/utils/sagaUtils';

const pagination = (state: RootState) =>
    state.administracion.catalogos.estadoReducer.response.data.info;
const states = (state: RootState) =>
    state.administracion.catalogos.estadoReducer.response.data.results[0].paisId;

function* getPreferences({ payload }: PayloadAction<number>) {
    const response: _ResponseApi<_OrderColumnsResponse[]> | null = yield* apiCall(
        estadoRequest.getPreferences,
        payload,
    );
    if (response) {
        yield put(
            actions.administracion.catalogos.estadoActions.setOrderColumns(
                estadoMapper.fromApiOrderColumns(response.data),
            ),
        );
    }
}

function* setUpdatetOrderColumns({ payload }: PayloadAction<_OrderColumnsRequest[]>) {
    const response: _ResponseApi<_OrderColumnsResponse[]> | null = yield* apiCall(
        estadoRequest.updatePreferences,
        payload,
    );
    if (response) {
        yield put(
            actions.administracion.catalogos.estadoActions.getOrderColumns(payload[0].vistaId),
        );
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Preferencias de columnas actualizadas',
                type: 'success',
            }),
        );
    }
}

function* getSearchEstado({ payload }: PayloadAction<_StateRequestParamsSearch>) {
    if (payload.paisId === 0 || typeof payload.paisId === 'string') return;

    const response: _ResponseApi<_ResponseApiData<_EstadoResponse>> | null = yield* apiCall(
        estadoRequest.search,
        { ...payload, parentId: payload.paisId },
    );
    if (response) {
        yield put(
            actions.administracion.catalogos.estadoActions.getOrderColumns(
                response.data.metadata.vista.id,
            ),
        );
        yield put(
            actions.administracion.catalogos.estadoActions.setSearchEstado(
                estadoMapper.fromApi(response.data),
            ),
        );
    }
}

function* addEstado({ payload }: PayloadAction<_SchemaEstado>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const paisId: number = yield select(states);

    const response: _ResponseApi<_EstadoResponse> | null = yield* apiCall(
        estadoRequest.add,
        payload,
    );
    if (response) {
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Estado agregado correctamente.',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.estadoActions.getSearchEstado({
                paisId,
                busqueda: '',
                page: currentPage,
                pageSize,
            }),
        );
    }
}

function* updateEstado({ payload }: PayloadAction<_UpdateRequestCatalog<_SchemaEstado>>) {
    const paisId: number = yield select(states);

    const response: _ResponseApi<_EstadoResponse> | null = yield* apiCall(
        estadoRequest.update,
        payload,
    );
    if (response) {
        const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);

        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Estado actualizado correctamente.',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.estadoActions.getSearchEstado({
                paisId,
                busqueda: '',
                page: currentPage,
                pageSize,
            }),
        );
    }
}

function* deleteEstado({ payload }: PayloadAction<number>) {
    const paisId: number = yield select(states);

    const response: _ResponseApi<_EstadoResponse> | null = yield* apiCall(
        estadoRequest.delete,
        payload,
    );
    if (response) {
        const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);

        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Estado eliminado correctamente.',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.estadoActions.getSearchEstado({
                paisId,
                busqueda: '',
                page: currentPage,
                pageSize,
            }),
        );
    }
}

export function* watchEstadoSagas() {
    yield takeLatest(
        actions.administracion.catalogos.estadoActions.getCatalogDependencies.type,
        getCatalogDependencies(
            actions.administracion.catalogos.estadoActions.setCatalogDependencies,
        ),
    );
    yield takeLatest(
        actions.administracion.catalogos.estadoActions.getCatalogDependenciesValidation.type,
        getCatalogDependenciesValidation(
            actions.administracion.catalogos.estadoActions.setCatalogDependenciesValidation,
        ),
    );
    yield takeLatest(actions.administracion.catalogos.estadoActions.getCatalogs.type, getCatalogs);
    yield takeLatest(
        actions.administracion.catalogos.estadoActions.getOrderColumns.type,
        getPreferences,
    );
    yield takeLatest(
        actions.administracion.catalogos.estadoActions.getSearchEstado.type,
        getSearchEstado,
    );
    yield takeLatest(actions.administracion.catalogos.estadoActions.addEstado.type, addEstado);
    yield takeLatest(
        actions.administracion.catalogos.estadoActions.updateEstado.type,
        updateEstado,
    );
    yield takeLatest(
        actions.administracion.catalogos.estadoActions.deleteEstado.type,
        deleteEstado,
    );
    yield takeLatest(
        actions.administracion.catalogos.estadoActions.setUpdatetOrderColumns.type,
        setUpdatetOrderColumns,
    );
}
