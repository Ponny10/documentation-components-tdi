import { call, put, select, takeLatest } from 'redux-saga/effects';
import type { PayloadAction } from '@reduxjs/toolkit';

import { actions } from 'store/slices';
import type { RootState } from 'store/index';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import { controlRequest } from './controlRequest';
import { controlMapper } from './controlMapper';
import type { _ControlResponse } from 'models/administracion/catalogos/control';
import type { _SchemaControl } from 'pages/controlDeCalidad/controles/schemaControl';
import { apiCall } from 'src/utils/sagaUtils';

const pagination = (state: RootState) =>
    state.administracion.catalogos.controlReducer.response.data.info;

function* getPreferences({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            controlRequest.getPreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.controlActions.setOrderColumns(
                    controlMapper.fromApiOrderColumns(response.data),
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
        console.log('ERROR ORDERCOLUMNS CONTROL ', error);
    }
}

function* getSearchControl({ payload }: PayloadAction<_RequestParamsSearch>) {
    try {
        const response: _ResponseApi<_ResponseApiData<_ControlResponse>> = yield call(
            controlRequest.search,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.controlActions.getOrderColumns(
                    response.data.metadata.vista.id,
                ),
            );
            yield put(
                actions.administracion.catalogos.controlActions.setSearchControl(
                    controlMapper.fromApi(response.data),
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
        console.log('ERROR EN SEARCH CONTROL ', error);
    }
}

function* getComboControl() {
    try {
        const response: _ResponseApi<{ id: number; descripcion: string }[]> = yield call(
            controlRequest.combo,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.controlActions.setComboControl(
                    response.data.map((value) => ({
                        label: value.descripcion,
                        value: value.id,
                    })),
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
        console.log('ERROR COMBO CONTROL ', error);
    }
}

function* addControl({ payload }: PayloadAction<_SchemaControl>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_ControlResponse> | null = yield* apiCall(
        controlRequest.add,
        controlMapper.toApi(payload),
    );
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Control agregado correctamente.',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.controlActions.getSearchControl({
                busqueda: '',
                page: currentPage,
                pageSize,
            }),
        );
    }
}

function* updateControl({ payload }: PayloadAction<_UpdateRequestCatalog<_SchemaControl>>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_ControlResponse> | null = yield* apiCall(controlRequest.update, {
        catalogItemId: payload.catalogItemId,
        ...controlMapper.toApi(payload),
    });
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Control actualizado correctamente.',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.controlActions.getSearchControl({
                busqueda: '',
                page: currentPage,
                pageSize,
            }),
        );
    }
}

function* deleteControl({ payload }: PayloadAction<number>) {
    try {
        const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
        const response: _ResponseApi<_ControlResponse> = yield call(controlRequest.delete, payload);
        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Control eliminado correctamente.',
                    type: 'success',
                }),
            );
            yield put(
                actions.administracion.catalogos.controlActions.getSearchControl({
                    busqueda: '',
                    page: currentPage,
                    pageSize,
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
        console.log('ERROR AL ELIMINAR CONTROL ', error);
    }
}

function* setUpdatetOrderColumns({ payload }: PayloadAction<_OrderColumnsRequest[]>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            controlRequest.updatePreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.controlActions.getOrderColumns(payload[0].vistaId),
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
        console.log('ERROR PREFERENCIAS CONTROL ', error);
    }
}

export function* watchControlSagas() {
    yield takeLatest(
        actions.administracion.catalogos.controlActions.getOrderColumns.type,
        getPreferences,
    );
    yield takeLatest(
        actions.administracion.catalogos.controlActions.getSearchControl.type,
        getSearchControl,
    );
    yield takeLatest(
        actions.administracion.catalogos.controlActions.getComboControl.type,
        getComboControl,
    );
    yield takeLatest(actions.administracion.catalogos.controlActions.addControl.type, addControl);
    yield takeLatest(
        actions.administracion.catalogos.controlActions.updateControl.type,
        updateControl,
    );
    yield takeLatest(
        actions.administracion.catalogos.controlActions.deleteControl.type,
        deleteControl,
    );
    yield takeLatest(
        actions.administracion.catalogos.controlActions.setUpdatetOrderColumns.type,
        setUpdatetOrderColumns,
    );
}
