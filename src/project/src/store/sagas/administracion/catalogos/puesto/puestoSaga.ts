import { call, put, select, takeLatest } from 'redux-saga/effects';
import type { PayloadAction } from '@reduxjs/toolkit';

import { actions } from 'store/slices';
import type { RootState } from 'store/index';
import { puestoRequest } from './puestoRequest';
import type { _Puesto, _PuestoResponse } from 'models/administracion/catalogos/puesto';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import { puestoMapper } from './puestoMapper';
import type { _SchemaPuesto } from 'pages/administracion/catalogos/puesto/schemaPuesto';
import { apiCall } from 'src/utils/sagaUtils';

const pagination = (state: RootState) =>
    state.administracion.catalogos.puestoReducer.response.data.info;
function* getPreferences({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            puestoRequest.getPreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.puestoActions.setOrderColumns(
                    puestoMapper.fromApiOrderColumns(response.data),
                ),
            );
        } else {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: response.errors[0].message,
                    type: 'error',
                }),
            );
        }
    } catch (error) {
        console.log('ERROR ORDERCOLUMNS PUESTO ', error);
    }
}

function* getSearchPuesto({ payload }: PayloadAction<_RequestParamsSearch>) {
    try {
        const response: _ResponseApi<_ResponseApiData<_PuestoResponse>> = yield call(
            puestoRequest.search,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.puestoActions.getOrderColumns(
                    response.data.metadata.vista.id,
                ),
            );
            yield put(
                actions.administracion.catalogos.puestoActions.setSearchPuesto(
                    puestoMapper.fromApi(response.data),
                ),
            );
        } else {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: response.errors[0].message,
                    type: 'error',
                }),
            );
        }
    } catch (error) {
        console.log('ERROR EN SEARCH PUESTO ', error);
    }
}
function* addPuesto({ payload }: PayloadAction<_SchemaPuesto>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_PuestoResponse> | null = yield* apiCall(
        puestoRequest.add,
        puestoMapper.toApi(payload),
    );
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Puesto agregado correctamente.',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.puestoActions.getSearchPuesto({
                busqueda: '',
                page: currentPage,
                pageSize: pageSize,
            }),
        );
    }
}

function* updatePuesto({ payload }: PayloadAction<_UpdateRequestCatalog<_SchemaPuesto>>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_PuestoResponse> | null = yield* apiCall(puestoRequest.update, {
        catalogItemId: payload.catalogItemId,
        ...puestoMapper.toApi(payload),
    });
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Puesto actualizado correctamente.',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.puestoActions.getSearchPuesto({
                busqueda: '',
                page: currentPage,
                pageSize: pageSize,
            }),
        );
    }
}

function* deletePuesto({ payload }: PayloadAction<number>) {
    try {
        const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
        const response: _ResponseApi<_PuestoResponse> = yield call(puestoRequest.delete, payload);
        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Puesto eliminado correctamente.',
                    type: 'success',
                }),
            );
            yield put(
                actions.administracion.catalogos.puestoActions.getSearchPuesto({
                    busqueda: '',
                    page: currentPage,
                    pageSize: pageSize,
                }),
            );
        } else {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: response.errors[0].message,
                    type: 'error',
                }),
            );
        }
    } catch (error) {
        console.log('FALLO AL ELIMINAR PUESTO ', error);
    }
}

function* setUpdatetOrderColumns({ payload }: PayloadAction<_OrderColumnsRequest[]>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            puestoRequest.updatePreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.puestoActions.getOrderColumns(payload[0].vistaId),
            );
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Preferencias de columnas actualizadas',
                    type: 'success',
                }),
            );
        } else {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: response.errors[0].message,
                    type: 'error',
                }),
            );
        }
    } catch (error) {
        console.log('ERROR ACTUALIZAR PREFERENCIAS PUESTO', error);
    }
}

export function* watchPuestoSagas() {
    yield takeLatest(
        actions.administracion.catalogos.puestoActions.getOrderColumns.type,
        getPreferences,
    );
    yield takeLatest(
        actions.administracion.catalogos.puestoActions.getSearchPuesto.type,
        getSearchPuesto,
    );
    yield takeLatest(actions.administracion.catalogos.puestoActions.addPuesto.type, addPuesto);
    yield takeLatest(
        actions.administracion.catalogos.puestoActions.updatePuesto.type,
        updatePuesto,
    );
    yield takeLatest(
        actions.administracion.catalogos.puestoActions.deletePuesto.type,
        deletePuesto,
    );
    yield takeLatest(
        actions.administracion.catalogos.puestoActions.setUpdatetOrderColumns.type,
        setUpdatetOrderColumns,
    );
}
