import type { PayloadAction } from '@reduxjs/toolkit';
import { put, select, takeLatest } from 'redux-saga/effects';

import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import type {
    _RackCompleteResponse,
    _RackRequest,
    _RackResponse,
} from 'models/administracion/catalogos/racks';
import type { RootState } from 'store/index';
import { actions } from 'store/slices';
import { apiCall } from 'src/utils/sagaUtils';
import { rackMapper } from './rackMapper';
import { rackRequest, racksRequest } from './rackRequest';
import {
    getCatalogDependencies,
    getCatalogDependenciesValidation,
    getCatalogs,
} from '../baseCatalog/sagaCatalog';

const pagination = (state: RootState) =>
    state.administracion.catalogos.racksReducer.response.data.info;

function* getPreferences({ payload }: PayloadAction<number>) {
    const response: _ApiSuccess<_OrderColumnsResponse[]> | null = yield* apiCall(
        rackRequest.getPreferences,
        payload,
    );

    if (response) {
        yield put(
            actions.administracion.catalogos.racksActions.setOrderColumns(
                rackMapper.fromApiOrderColumns(response.data),
            ),
        );
    }
}

function* getSearchRack({ payload }: PayloadAction<_RequestParamsSearch>) {
    const response: _ApiSuccess<_ResponseApiData<_RackResponse>> | null = yield* apiCall(
        rackRequest.search,
        payload,
    );

    if (response) {
        yield put(
            actions.administracion.catalogos.racksActions.getOrderColumns(
                response.data.metadata.vista.id,
            ),
        );
        yield put(
            actions.administracion.catalogos.racksActions.setSearchRack(
                rackMapper.fromApi(response.data),
            ),
        );
    }
}

function* getRackById({ payload }: PayloadAction<number>) {
    const response: _ResponseApi<_RackCompleteResponse> | null = yield* apiCall(
        racksRequest.byId,
        payload,
    );

    if (response?.success) {
        yield put(
            actions.administracion.catalogos.racksActions.setRackById(
                rackMapper.fromApiComplete(response.data),
            ),
        );
    }
}

function* refreshPage(message: string, closeForm = false) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);

    yield put(
        actions.general.setToast({
            id: Date.now(),
            message,
            type: 'success',
        }),
    );
    yield put(
        actions.administracion.catalogos.racksActions.getSearchRack({
            busqueda: '',
            page: currentPage,
            pageSize,
        }),
    );

    if (closeForm) {
        yield put(actions.administracion.catalogos.racksActions.setSaveSucceeded(true));
    }
}

function* addRack({ payload }: PayloadAction<_RackRequest>) {
    const response: _ResponseApi<_RackCompleteResponse> | null = yield* apiCall(
        racksRequest.addComplete,
        payload,
    );

    if (response) yield* refreshPage('Rack agregado correctamente.', true);
}

function* updateRack({ payload }: PayloadAction<_UpdateRequestCatalog<_RackRequest>>) {
    const response: _ResponseApi<_RackResponse> | null = yield* apiCall(rackRequest.update, {
        catalogItemId: payload.catalogItemId,
        ...rackMapper.toApi(payload.rack),
    });

    if (!response) return;

    if (payload.posiciones.length) {
        const created: _ResponseApi<_RackCompleteResponse['posiciones']> | null = yield* apiCall(
            racksRequest.createPositions,
            payload.posiciones.map((clave) => ({ clave, rackFk: payload.catalogItemId })),
        );
        if (!created) return;
    }

    yield* refreshPage('Rack actualizado correctamente.', true);
}

function* deleteRack({ payload }: PayloadAction<number>) {
    const response: _ResponseApi<_RackResponse> | null = yield* apiCall(
        rackRequest.delete,
        payload,
    );

    if (response) yield* refreshPage('Rack eliminado correctamente.');
}

function* updatePreferences({ payload }: PayloadAction<_OrderColumnsRequest[]>) {
    const response: _ApiSuccess<_OrderColumnsResponse[]> | null = yield* apiCall(
        rackRequest.updatePreferences,
        payload,
    );

    if (response) {
        yield put(
            actions.administracion.catalogos.racksActions.getOrderColumns(payload[0].vistaId),
        );
    }
}

export function* watchRacksSagas() {
    yield takeLatest(
        actions.administracion.catalogos.racksActions.getCatalogDependencies.type,
        getCatalogDependencies(
            actions.administracion.catalogos.racksActions.setCatalogDependencies,
        ),
    );
    yield takeLatest(
        actions.administracion.catalogos.racksActions.getCatalogDependenciesValidation.type,
        getCatalogDependenciesValidation(
            actions.administracion.catalogos.racksActions.setCatalogDependenciesValidation,
        ),
    );
    yield takeLatest(actions.administracion.catalogos.racksActions.getCatalogs.type, getCatalogs);
    yield takeLatest(
        actions.administracion.catalogos.racksActions.getOrderColumns.type,
        getPreferences,
    );
    yield takeLatest(
        actions.administracion.catalogos.racksActions.getSearchRack.type,
        getSearchRack,
    );
    yield takeLatest(actions.administracion.catalogos.racksActions.getRackById.type, getRackById);
    yield takeLatest(actions.administracion.catalogos.racksActions.addRack.type, addRack);
    yield takeLatest(actions.administracion.catalogos.racksActions.updateRack.type, updateRack);
    yield takeLatest(actions.administracion.catalogos.racksActions.deleteRack.type, deleteRack);
    yield takeLatest(
        actions.administracion.catalogos.racksActions.setUpdatetOrderColumns.type,
        updatePreferences,
    );
}
