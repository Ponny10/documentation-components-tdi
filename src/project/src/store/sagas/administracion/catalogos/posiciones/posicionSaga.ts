import type { PayloadAction } from '@reduxjs/toolkit';
import { put, select, takeLatest } from 'redux-saga/effects';

import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import type { _PosicionResponse } from 'models/administracion/catalogos/posiciones';
import type { _SchemaPosicion } from 'pages/administracion/catalogos/posiciones/schemaPosicion';
import type { RootState } from 'store/index';
import { actions } from 'store/slices';
import { apiCall } from 'src/utils/sagaUtils';
import { posicionMapper } from './posicionMapper';
import { posicionRequest } from './posicionRequest';

const pagination = (state: RootState) =>
    state.administracion.catalogos.posicionesReducer.response.data.info;

function* getPreferences({ payload }: PayloadAction<number>) {
    const response: _ApiSuccess<_OrderColumnsResponse[]> | null = yield* apiCall(
        posicionRequest.getPreferences,
        payload,
    );

    if (response) {
        yield put(
            actions.administracion.catalogos.posicionesActions.setOrderColumns(
                posicionMapper.fromApiOrderColumns(response.data),
            ),
        );
    }
}

function* getSearchPosicion({ payload }: PayloadAction<_RequestParamsSearch>) {
    const response: _ApiSuccess<_ResponseApiData<_PosicionResponse>> | null = yield* apiCall(
        posicionRequest.search,
        payload,
    );

    if (response) {
        yield put(
            actions.administracion.catalogos.posicionesActions.getOrderColumns(
                response.data.metadata.vista.id,
            ),
        );
        yield put(
            actions.administracion.catalogos.posicionesActions.setSearchPosicion(
                posicionMapper.fromApi(response.data),
            ),
        );
    }
}

function* refreshPage(message: string) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);

    yield put(actions.general.setCatalogStatus('success'));
    yield put(
        actions.general.setToast({
            id: Date.now(),
            message,
            type: 'success',
        }),
    );
    yield put(
        actions.administracion.catalogos.posicionesActions.getSearchPosicion({
            busqueda: '',
            page: currentPage,
            pageSize,
        }),
    );
}

function* addPosicion({ payload }: PayloadAction<_SchemaPosicion>) {
    const response: _ResponseApi<_PosicionResponse> | null = yield* apiCall(
        posicionRequest.add,
        posicionMapper.toApi(payload),
    );

    if (response) yield* refreshPage('Posición agregada correctamente.');
}

function* updatePosicion({ payload }: PayloadAction<_UpdateRequestCatalog<_SchemaPosicion>>) {
    const response: _ResponseApi<_PosicionResponse> | null = yield* apiCall(
        posicionRequest.update,
        {
            catalogItemId: payload.catalogItemId,
            ...posicionMapper.toApi(payload),
        },
    );

    if (response) yield* refreshPage('Posición actualizada correctamente.');
}

function* deletePosicion({ payload }: PayloadAction<number>) {
    const response: _ResponseApi<_PosicionResponse> | null = yield* apiCall(
        posicionRequest.delete,
        payload,
    );

    if (response) yield* refreshPage('Posición eliminada correctamente.');
}

function* updatePreferences({ payload }: PayloadAction<_OrderColumnsRequest[]>) {
    const response: _ApiSuccess<_OrderColumnsResponse[]> | null = yield* apiCall(
        posicionRequest.updatePreferences,
        payload,
    );

    if (response) {
        yield put(
            actions.administracion.catalogos.posicionesActions.getOrderColumns(payload[0].vistaId),
        );
    }
}

export function* watchPosicionesSagas() {
    yield takeLatest(
        actions.administracion.catalogos.posicionesActions.getOrderColumns.type,
        getPreferences,
    );
    yield takeLatest(
        actions.administracion.catalogos.posicionesActions.getSearchPosicion.type,
        getSearchPosicion,
    );
    yield takeLatest(
        actions.administracion.catalogos.posicionesActions.addPosicion.type,
        addPosicion,
    );
    yield takeLatest(
        actions.administracion.catalogos.posicionesActions.updatePosicion.type,
        updatePosicion,
    );
    yield takeLatest(
        actions.administracion.catalogos.posicionesActions.deletePosicion.type,
        deletePosicion,
    );
    yield takeLatest(
        actions.administracion.catalogos.posicionesActions.setUpdatetOrderColumns.type,
        updatePreferences,
    );
}
