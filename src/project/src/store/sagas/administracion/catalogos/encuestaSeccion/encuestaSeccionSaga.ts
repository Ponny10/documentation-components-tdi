import { put, select, takeLatest } from 'redux-saga/effects';
import type { PayloadAction } from '@reduxjs/toolkit';

import { actions } from 'store/slices';
import type { RootState } from 'store/index';
import type { _EncuestaSeccionResponse } from 'models/administracion/catalogos/encuestaSeccion';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import type { _SchemaEncuestaSeccion } from 'pages/administracion/catalogos/encuestaSeccion/schemaEncuestaSeccion';
import { apiCall } from 'src/utils/sagaUtils';
import { encuestaSeccionMapper } from './encuestaSeccionMapper';
import { encuestaSeccionRequest } from './encuestaSeccionRequest';

const pagination = (state: RootState) =>
    state.administracion.catalogos.encuestaSeccionReducer.response.data.info;

function* getSearchEncuestaSeccion({ payload }: PayloadAction<_RequestParamsSearch>) {
    const response: _ResponseApi<_ResponseApiData<_EncuestaSeccionResponse>> | null =
        yield* apiCall(encuestaSeccionRequest.search, payload);
    if (response) {
        yield put(
            actions.administracion.catalogos.encuestaSeccionActions.setSearchEncuestaSeccion(
                encuestaSeccionMapper.fromApi(response.data),
            ),
        );
        if (response.data.metadata?.vista.id) {
            yield put(
                actions.administracion.catalogos.encuestaSeccionActions.getOrderColumns(
                    response.data.metadata.vista.id,
                ),
            );
        }
    }
}

function* getOrderColumns({ payload }: PayloadAction<number>) {
    const response: _ResponseApi<_OrderColumnsResponse[]> | null = yield* apiCall(
        encuestaSeccionRequest.getPreferences,
        payload,
    );
    if (response) {
        yield put(
            actions.administracion.catalogos.encuestaSeccionActions.setOrderColumns(
                encuestaSeccionMapper.fromApiOrderColumns(response.data),
            ),
        );
    }
}

function* setUpdatetOrderColumns({ payload }: PayloadAction<_OrderColumnsRequest[]>) {
    const response: _ResponseApi<_OrderColumnsResponse[]> | null = yield* apiCall(
        encuestaSeccionRequest.updatePreferences,
        payload,
    );
    if (response) {
        yield put(
            actions.administracion.catalogos.encuestaSeccionActions.getOrderColumns(
                payload[0].vistaId,
            ),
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

function* refresh() {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    yield put(
        actions.administracion.catalogos.encuestaSeccionActions.getSearchEncuestaSeccion({
            busqueda: '',
            page: currentPage,
            pageSize,
        }),
    );
}

function* addEncuestaSeccion({ payload }: PayloadAction<_SchemaEncuestaSeccion>) {
    const response: _ResponseApi<_EncuestaSeccionResponse> | null = yield* apiCall(
        encuestaSeccionRequest.add,
        encuestaSeccionMapper.toApi(payload),
    );
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Encuesta sección agregada correctamente.',
                type: 'success',
            }),
        );
        yield* refresh();
    }
}

function* updateEncuestaSeccion({
    payload,
}: PayloadAction<_UpdateRequestCatalog<_SchemaEncuestaSeccion>>) {
    const response: _ResponseApi<_EncuestaSeccionResponse> | null = yield* apiCall(
        encuestaSeccionRequest.update,
        { catalogItemId: payload.catalogItemId, ...encuestaSeccionMapper.toApi(payload) },
    );
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Encuesta sección actualizada correctamente.',
                type: 'success',
            }),
        );
        yield* refresh();
    }
}

function* deleteEncuestaSeccion({ payload }: PayloadAction<number>) {
    const response: _ResponseApi<_EncuestaSeccionResponse> | null = yield* apiCall(
        encuestaSeccionRequest.delete,
        payload,
    );
    if (response) {
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Encuesta sección eliminada correctamente.',
                type: 'success',
            }),
        );
        yield* refresh();
    }
}

const actionsEncuestaSeccion = actions.administracion.catalogos.encuestaSeccionActions;
export function* watchEncuestaSeccionSagas() {
    yield takeLatest(
        actionsEncuestaSeccion.getSearchEncuestaSeccion.type,
        getSearchEncuestaSeccion,
    );
    yield takeLatest(actionsEncuestaSeccion.getOrderColumns.type, getOrderColumns);
    yield takeLatest(actionsEncuestaSeccion.setUpdatetOrderColumns.type, setUpdatetOrderColumns);
    yield takeLatest(actionsEncuestaSeccion.addEncuestaSeccion.type, addEncuestaSeccion);
    yield takeLatest(actionsEncuestaSeccion.updateEncuestaSeccion.type, updateEncuestaSeccion);
    yield takeLatest(actionsEncuestaSeccion.deleteEncuestaSeccion.type, deleteEncuestaSeccion);
}
