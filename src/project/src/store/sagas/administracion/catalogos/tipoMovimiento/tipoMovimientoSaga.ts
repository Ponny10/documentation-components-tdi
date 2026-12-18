import { call, put, select, takeLatest } from 'redux-saga/effects';
import type { PayloadAction } from '@reduxjs/toolkit';

import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import type {
    _TipoMovimiento,
    _TipoMovimientoResponse,
} from 'models/administracion/catalogos/tipoMovimiento';
import type { _SchemaTipoMovimiento } from 'pages/administracion/catalogos/tipoMovimiento/schemaTipoMovimiento';
import type { RootState } from 'store/index';
import { actions } from 'store/slices';
import { tipoMovimientoMapper } from './tipoMovimientoMapper';
import { tipoMovimientoRequest } from './tipoMovimientoRequest';
import { apiCall } from 'src/utils/sagaUtils';

const pagination = (state: RootState) =>
    state.administracion.catalogos.tipoMovimientoReducer.response.data.info;

function* getPreferences({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            tipoMovimientoRequest.getPreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.tipoMovimientoActions.setOrderColumns(
                    tipoMovimientoMapper.fromApiOrderColumns(response.data),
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
        console.log('ERROR ORDERCOLUMNS TIPO MOVIMIENTO ', error);
    }
}

function* getSearchTipoMovimiento({ payload }: PayloadAction<_RequestParamsSearch>) {
    try {
        const response: _ResponseApi<_ResponseApiData<_TipoMovimientoResponse>> = yield call(
            tipoMovimientoRequest.search,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.tipoMovimientoActions.getOrderColumns(
                    response.data.metadata.vista.id,
                ),
            );
            yield put(
                actions.administracion.catalogos.tipoMovimientoActions.setSearchTipoMovimiento(
                    tipoMovimientoMapper.fromApi(response.data),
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
        console.log('ERROR SEARCH TIPO MOVIMIENTO ', error);
    }
}

function* refreshSearch() {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    yield put(
        actions.administracion.catalogos.tipoMovimientoActions.getSearchTipoMovimiento({
            busqueda: '',
            page: currentPage,
            pageSize,
        }),
    );
}

function* addTipoMovimiento({ payload }: PayloadAction<_SchemaTipoMovimiento>) {
    const response: _ResponseApi<_TipoMovimientoResponse> | null = yield* apiCall(
        tipoMovimientoRequest.add,
        payload,
    );
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Tipo movimiento agregado correctamente',
                type: 'success',
            }),
        );
        yield call(refreshSearch);
    }
}

function* updateTipoMovimiento({
    payload,
}: PayloadAction<_UpdateRequestCatalog<_SchemaTipoMovimiento>>) {
    const response: _ResponseApi<_TipoMovimientoResponse> | null = yield* apiCall(
        tipoMovimientoRequest.update,
        payload,
    );
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Tipo movimiento actualizado correctamente',
                type: 'success',
            }),
        );
        yield call(refreshSearch);
    }
}

function* deleteTipoMovimiento({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_TipoMovimiento> = yield call(
            tipoMovimientoRequest.delete,
            payload,
        );
        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Tipo movimiento eliminado correctamente',
                    type: 'success',
                }),
            );
            yield call(refreshSearch);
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
        console.log('ERROR DELETE TIPO MOVIMIENTO ', error);
    }
}

function* setUpdatetOrderColumns({ payload }: PayloadAction<_OrderColumnsRequest[]>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            tipoMovimientoRequest.updatePreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Preferencias actualizadas correctamente',
                    type: 'success',
                }),
            );
            yield call(refreshSearch);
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
        console.log('ERROR UPDATE PREFERENCES TIPO MOVIMIENTO ', error);
    }
}

export function* watchTipoMovimientoSagas() {
    yield takeLatest(
        actions.administracion.catalogos.tipoMovimientoActions.getOrderColumns.type,
        getPreferences,
    );
    yield takeLatest(
        actions.administracion.catalogos.tipoMovimientoActions.getSearchTipoMovimiento.type,
        getSearchTipoMovimiento,
    );
    yield takeLatest(
        actions.administracion.catalogos.tipoMovimientoActions.addTipoMovimiento.type,
        addTipoMovimiento,
    );
    yield takeLatest(
        actions.administracion.catalogos.tipoMovimientoActions.updateTipoMovimiento.type,
        updateTipoMovimiento,
    );
    yield takeLatest(
        actions.administracion.catalogos.tipoMovimientoActions.deleteTipoMovimiento.type,
        deleteTipoMovimiento,
    );
    yield takeLatest(
        actions.administracion.catalogos.tipoMovimientoActions.setUpdatetOrderColumns.type,
        setUpdatetOrderColumns,
    );
}
