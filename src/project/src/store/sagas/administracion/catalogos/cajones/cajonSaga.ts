import type { PayloadAction } from '@reduxjs/toolkit';
import { put, select, takeLatest } from 'redux-saga/effects';

import { actions } from 'store/slices';
import type { RootState } from 'store/index';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import type { _CajonResponse, _CajonSearchResponse } from 'models/administracion/catalogos/cajones';
import type { _SchemaCajon } from 'pages/administracion/catalogos/cajones/schemaCajon';
import { apiCall } from 'src/utils/sagaUtils';
import { cajonMapper } from './cajonMapper';
import { cajonRequest } from './cajonRequest';

const pagination = (state: RootState) =>
    state.administracion.catalogos.cajonesReducer.response.data.info;

function* getPreferences({ payload }: PayloadAction<number>) {
    const response: _ApiSuccess<_OrderColumnsResponse[]> | null = yield* apiCall(
        cajonRequest.getPreferences,
        payload,
    );

    if (response) {
        yield put(
            actions.administracion.catalogos.cajonesActions.setOrderColumns(
                cajonMapper.fromApiOrderColumns(response.data),
            ),
        );
    }
}

function* getSearchCajon({ payload }: PayloadAction<_RequestParamsSearch>) {
    const response: _ApiSuccess<_ResponseApiData<_CajonSearchResponse>> | null = yield* apiCall(
        cajonRequest.search,
        payload,
    );

    if (response) {
        yield put(
            actions.administracion.catalogos.cajonesActions.getOrderColumns(
                response.data.metadata.vista.id,
            ),
        );
        yield put(
            actions.administracion.catalogos.cajonesActions.setSearchCajon(
                cajonMapper.fromApi(response.data),
            ),
        );
    }
}

function* getCajonesList() {
    const response: _ApiSuccess<_ItemCatalog[]> | null = yield* apiCall(cajonRequest.combo);

    if (response) {
        yield put(actions.administracion.catalogos.cajonesActions.setCajonesList(response.data));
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
        actions.administracion.catalogos.cajonesActions.getSearchCajon({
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
}

function* addCajon({ payload }: PayloadAction<_SchemaCajon>) {
    const response: _ResponseApi<_CajonResponse> | null = yield* apiCall(
        cajonRequest.add,
        cajonMapper.toApi(payload),
    );

    if (response) yield* refreshPage('Cajón agregado correctamente.');
}

function* updateCajon({ payload }: PayloadAction<_UpdateRequestCatalog<_SchemaCajon>>) {
    const response: _ResponseApi<_CajonResponse> | null = yield* apiCall(cajonRequest.update, {
        catalogItemId: payload.catalogItemId,
        ...cajonMapper.toApi(payload),
    });

    if (response) yield* refreshPage('Cajón actualizado correctamente.');
}

function* deleteCajon({ payload }: PayloadAction<number>) {
    const response: _ResponseApi<_CajonResponse> | null = yield* apiCall(
        cajonRequest.delete,
        payload,
    );

    if (response) yield* refreshPage('Cajón eliminado correctamente.');
}

function* updatePreferences({ payload }: PayloadAction<_OrderColumnsRequest[]>) {
    const response: _ApiSuccess<_OrderColumnsResponse[]> | null = yield* apiCall(
        cajonRequest.updatePreferences,
        payload,
    );

    if (response) {
        yield put(
            actions.administracion.catalogos.cajonesActions.getOrderColumns(payload[0].vistaId),
        );
    }
}

export function* watchCajonesSagas() {
    yield takeLatest(
        actions.administracion.catalogos.cajonesActions.getOrderColumns.type,
        getPreferences,
    );
    yield takeLatest(
        actions.administracion.catalogos.cajonesActions.getSearchCajon.type,
        getSearchCajon,
    );
    yield takeLatest(
        actions.administracion.catalogos.cajonesActions.getCajonesList.type,
        getCajonesList,
    );
    yield takeLatest(actions.administracion.catalogos.cajonesActions.addCajon.type, addCajon);
    yield takeLatest(actions.administracion.catalogos.cajonesActions.updateCajon.type, updateCajon);
    yield takeLatest(actions.administracion.catalogos.cajonesActions.deleteCajon.type, deleteCajon);
    yield takeLatest(
        actions.administracion.catalogos.cajonesActions.setUpdatetOrderColumns.type,
        updatePreferences,
    );
}
