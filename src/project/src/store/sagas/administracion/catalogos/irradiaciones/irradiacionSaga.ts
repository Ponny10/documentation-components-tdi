import type { PayloadAction } from '@reduxjs/toolkit';
import { put, select, takeLatest } from 'redux-saga/effects';

import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import type { _IrradiacionResponse } from 'models/administracion/catalogos/irradiaciones';
import type { _SchemaIrradiacion } from 'pages/administracion/catalogos/irradiaciones/schemaIrradiacion';
import { apiCall } from 'src/utils/sagaUtils';
import type { RootState } from 'store/index';
import { actions } from 'store/slices';
import { irradiacionMapper } from './irradiacionMapper';
import { irradiacionRequest } from './irradiacionRequest';

const pagination = (state: RootState) =>
    state.administracion.catalogos.irradiacionesReducer.response.data.info;

function* getPreferences({ payload }: PayloadAction<number>) {
    const response: _ApiSuccess<_OrderColumnsResponse[]> | null = yield* apiCall(
        irradiacionRequest.getPreferences,
        payload,
    );

    if (response) {
        yield put(
            actions.administracion.catalogos.irradiacionesActions.setOrderColumns(
                irradiacionMapper.fromApiOrderColumns(response.data),
            ),
        );
    }
}

function* getSearchIrradiacion({ payload }: PayloadAction<_RequestParamsSearch>) {
    const response: _ApiSuccess<_ResponseApiData<_IrradiacionResponse>> | null = yield* apiCall(
        irradiacionRequest.search,
        payload,
    );

    if (response) {
        yield put(
            actions.administracion.catalogos.irradiacionesActions.getOrderColumns(
                response.data.metadata.vista.id,
            ),
        );
        yield put(
            actions.administracion.catalogos.irradiacionesActions.setSearchIrradiacion(
                irradiacionMapper.fromApi(response.data),
            ),
        );
    }
}

function* getIrradiacionesList() {
    const response: _ApiSuccess<_ItemCatalog[]> | null = yield* apiCall(irradiacionRequest.combo);

    if (response) {
        yield put(
            actions.administracion.catalogos.irradiacionesActions.setIrradiacionesList(
                response.data,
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
        actions.administracion.catalogos.irradiacionesActions.getSearchIrradiacion({
            busqueda: '',
            page: currentPage,
            pageSize,
        }),
    );
    yield put(actions.administracion.catalogos.irradiacionesActions.getIrradiacionesList());
}

function* addIrradiacion({ payload }: PayloadAction<_SchemaIrradiacion>) {
    const response: _ResponseApi<_IrradiacionResponse> | null = yield* apiCall(
        irradiacionRequest.add,
        irradiacionMapper.toApi(payload),
    );

    if (response) yield* refreshPage('Irradiación agregada correctamente.');
}

function* updateIrradiacion({ payload }: PayloadAction<_UpdateRequestCatalog<_SchemaIrradiacion>>) {
    const response: _ResponseApi<_IrradiacionResponse> | null = yield* apiCall(
        irradiacionRequest.update,
        {
            catalogItemId: payload.catalogItemId,
            ...irradiacionMapper.toApi(payload),
        },
    );

    if (response) yield* refreshPage('Irradiación actualizada correctamente.');
}

function* deleteIrradiacion({ payload }: PayloadAction<number>) {
    const response: _ResponseApi<_IrradiacionResponse> | null = yield* apiCall(
        irradiacionRequest.delete,
        payload,
    );

    if (response) yield* refreshPage('Irradiación eliminada correctamente.');
}

function* updatePreferences({ payload }: PayloadAction<_OrderColumnsRequest[]>) {
    const response: _ApiSuccess<_OrderColumnsResponse[]> | null = yield* apiCall(
        irradiacionRequest.updatePreferences,
        payload,
    );

    if (response) {
        yield put(
            actions.administracion.catalogos.irradiacionesActions.getOrderColumns(
                payload[0].vistaId,
            ),
        );
    }
}

export function* watchIrradiacionesSagas() {
    yield takeLatest(
        actions.administracion.catalogos.irradiacionesActions.getOrderColumns.type,
        getPreferences,
    );
    yield takeLatest(
        actions.administracion.catalogos.irradiacionesActions.getSearchIrradiacion.type,
        getSearchIrradiacion,
    );
    yield takeLatest(
        actions.administracion.catalogos.irradiacionesActions.getIrradiacionesList.type,
        getIrradiacionesList,
    );
    yield takeLatest(
        actions.administracion.catalogos.irradiacionesActions.addIrradiacion.type,
        addIrradiacion,
    );
    yield takeLatest(
        actions.administracion.catalogos.irradiacionesActions.updateIrradiacion.type,
        updateIrradiacion,
    );
    yield takeLatest(
        actions.administracion.catalogos.irradiacionesActions.deleteIrradiacion.type,
        deleteIrradiacion,
    );
    yield takeLatest(
        actions.administracion.catalogos.irradiacionesActions.setUpdatetOrderColumns.type,
        updatePreferences,
    );
}
