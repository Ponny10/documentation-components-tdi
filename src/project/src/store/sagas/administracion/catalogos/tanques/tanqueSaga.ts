import type { PayloadAction } from '@reduxjs/toolkit';
import { put, select, takeLatest } from 'redux-saga/effects';

import { actions } from 'store/slices';
import type { RootState } from 'store/index';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import type {
    _TanqueCompleteResponse,
    _TanqueRequest,
    _TanqueResponse,
} from 'models/administracion/catalogos/tanques';
import { apiCall } from 'src/utils/sagaUtils';
import { tanqueMapper } from './tanqueMapper';
import { tanqueRequest, tanquesRequest } from './tanqueRequest';

const pagination = (state: RootState) =>
    state.administracion.catalogos.tanquesReducer.response.data.info;

function* getPreferences({ payload }: PayloadAction<number>) {
    const response: _ApiSuccess<_OrderColumnsResponse[]> | null = yield* apiCall(
        tanqueRequest.getPreferences,
        payload,
    );

    if (response) {
        yield put(
            actions.administracion.catalogos.tanquesActions.setOrderColumns(
                tanqueMapper.fromApiOrderColumns(response.data),
            ),
        );
    }
}

function* getSearchTanque({ payload }: PayloadAction<_RequestParamsSearch>) {
    const response: _ApiSuccess<_ResponseApiData<_TanqueResponse>> | null = yield* apiCall(
        tanqueRequest.search,
        payload,
    );

    if (response) {
        yield put(
            actions.administracion.catalogos.tanquesActions.getOrderColumns(
                response.data.metadata.vista.id,
            ),
        );
        yield put(
            actions.administracion.catalogos.tanquesActions.setSearchTanque(
                tanqueMapper.fromApi(response.data),
            ),
        );
    }
}

function* getTanqueById({ payload }: PayloadAction<number>) {
    const response: _ResponseApi<_TanqueCompleteResponse> | null = yield* apiCall(
        tanquesRequest.byId,
        payload,
    );

    if (response?.success) {
        yield put(
            actions.administracion.catalogos.tanquesActions.setTanqueById(
                tanqueMapper.fromApiComplete(response.data),
            ),
        );
    }
}

function* getTanquesList() {
    const response: _ApiSuccess<_ItemCatalog[]> | null = yield* apiCall(tanqueRequest.combo);

    if (response) {
        yield put(actions.administracion.catalogos.tanquesActions.setTanquesList(response.data));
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
        actions.administracion.catalogos.tanquesActions.getSearchTanque({
            busqueda: '',
            page: currentPage,
            pageSize,
        }),
    );
    yield put(
        actions.administracion.catalogos.racksActions.getCatalogs({
            catalogs: {},
            context: 'Racks',
        }),
    );

    if (closeForm) {
        yield put(actions.administracion.catalogos.tanquesActions.setSaveSucceeded(true));
    }
}

function* addTanque({ payload }: PayloadAction<_TanqueRequest>) {
    const response: _ResponseApi<_TanqueCompleteResponse> | null = yield* apiCall(
        tanquesRequest.addTanque,
        tanqueMapper.toApi(payload),
    );

    if (response?.success) yield* refreshPage('Tanque agregado correctamente.', true);
}

function* updateTanque({ payload }: PayloadAction<_UpdateRequestCatalog<_TanqueRequest>>) {
    const response: _ResponseApi<_TanqueCompleteResponse> | null = yield* apiCall(
        tanqueRequest.update,
        {
            catalogItemId: payload.catalogItemId,
            ...tanqueMapper.toApi(payload),
        },
    );

    if (response) yield* refreshPage('Tanque actualizado correctamente.', true);
}

function* deleteTanque({ payload }: PayloadAction<number>) {
    const response: _ResponseApi<_TanqueCompleteResponse> | null = yield* apiCall(
        tanqueRequest.delete,
        payload,
    );

    if (response) yield* refreshPage('Tanque eliminado correctamente.');
}

function* updatePreferences({ payload }: PayloadAction<_OrderColumnsRequest[]>) {
    const response: _ApiSuccess<_OrderColumnsResponse[]> | null = yield* apiCall(
        tanqueRequest.updatePreferences,
        payload,
    );

    if (response) {
        yield put(
            actions.administracion.catalogos.tanquesActions.getOrderColumns(payload[0].vistaId),
        );
    }
}

export function* watchTanquesSagas() {
    yield takeLatest(
        actions.administracion.catalogos.tanquesActions.getOrderColumns.type,
        getPreferences,
    );
    yield takeLatest(
        actions.administracion.catalogos.tanquesActions.getSearchTanque.type,
        getSearchTanque,
    );
    yield takeLatest(
        actions.administracion.catalogos.tanquesActions.getTanqueById.type,
        getTanqueById,
    );
    yield takeLatest(
        actions.administracion.catalogos.tanquesActions.getTanquesList.type,
        getTanquesList,
    );
    yield takeLatest(actions.administracion.catalogos.tanquesActions.addTanque.type, addTanque);
    yield takeLatest(
        actions.administracion.catalogos.tanquesActions.updateTanque.type,
        updateTanque,
    );
    yield takeLatest(
        actions.administracion.catalogos.tanquesActions.deleteTanque.type,
        deleteTanque,
    );
    yield takeLatest(
        actions.administracion.catalogos.tanquesActions.setUpdatetOrderColumns.type,
        updatePreferences,
    );
}
