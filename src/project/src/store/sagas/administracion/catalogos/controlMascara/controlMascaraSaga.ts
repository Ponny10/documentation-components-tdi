import { call, put, select, takeLatest } from 'redux-saga/effects';
import type { PayloadAction } from '@reduxjs/toolkit';

import { actions } from 'store/slices';
import type { RootState } from 'store/index';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import { controlMascaraRequest } from './controlMascaraRequest';
import { controlMascaraMapper } from './controlMascaraMapper';
import type { _ControlMascaraResponse } from 'models/administracion/catalogos/controlMascara';
import type { _SchemaControlMascara } from 'pages/administracion/catalogos/controlMascara/schemaControlMascara';
import { apiCall } from 'src/utils/sagaUtils';

const pagination = (state: RootState) =>
    state.administracion.catalogos.controlMascaraReducer.response.data.info;

function* getPreferences({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            controlMascaraRequest.getPreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.controlMascaraActions.setOrderColumns(
                    controlMascaraMapper.fromApiOrderColumns(response.data),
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
        console.log('ERROR ORDERCOLUMNS CONTROL DE MASACARA ', error);
    }
}

function* getSearchControlMascara({ payload }: PayloadAction<_RequestParamsSearch>) {
    try {
        const response: _ResponseApi<_ResponseApiData<_ControlMascaraResponse>> = yield call(
            controlMascaraRequest.search,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.controlMascaraActions.getOrderColumns(
                    response.data.metadata.vista.id,
                ),
            );
            yield put(
                actions.administracion.catalogos.controlMascaraActions.setSearchControlMascara(
                    controlMascaraMapper.fromApi(response.data),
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
        console.log('ERROR EN SEARCH CONTROL DE MASACARA ', error);
    }
}

function* addControlMascara({ payload }: PayloadAction<_SchemaControlMascara>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_ControlMascaraResponse> | null = yield* apiCall(
        controlMascaraRequest.add,
        controlMascaraMapper.toApi(payload),
    );
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Control de mascara agregado correctamente.',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.controlMascaraActions.getSearchControlMascara({
                busqueda: '',
                page: currentPage,
                pageSize: pageSize,
            }),
        );
    }
}

function* updateControlMascara({
    payload,
}: PayloadAction<_UpdateRequestCatalog<_SchemaControlMascara>>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_ControlMascaraResponse> | null = yield* apiCall(
        controlMascaraRequest.update,
        {
            catalogItemId: payload.catalogItemId,
            ...controlMascaraMapper.toApi(payload),
        },
    );
    if (response) {
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Control de mascara actualizado correctamente.',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.controlMascaraActions.getSearchControlMascara({
                busqueda: '',
                page: currentPage,
                pageSize: pageSize,
            }),
        );
    }
}

function* deleteControlMascara({ payload }: PayloadAction<number>) {
    try {
        const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
        const response: _ResponseApi<_ControlMascaraResponse> = yield call(
            controlMascaraRequest.delete,
            payload,
        );
        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Control de mascara eliminado correctamente.',
                    type: 'success',
                }),
            );
            yield put(
                actions.administracion.catalogos.controlMascaraActions.getSearchControlMascara({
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
        console.log('FALLO AL ELIMINAR CONTROL DE MASACARA ', error);
    }
}

function* setUpdatetOrderColumns({ payload }: PayloadAction<_OrderColumnsRequest[]>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            controlMascaraRequest.updatePreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.controlMascaraActions.getOrderColumns(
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
        console.log('ERROR ACTUALIZAR PREFERENCIAS CONTROL DE MASACARA', error);
    }
}

export function* watchControlMascarasSagas() {
    yield takeLatest(
        actions.administracion.catalogos.controlMascaraActions.getOrderColumns.type,
        getPreferences,
    );
    yield takeLatest(
        actions.administracion.catalogos.controlMascaraActions.getSearchControlMascara.type,
        getSearchControlMascara,
    );
    yield takeLatest(
        actions.administracion.catalogos.controlMascaraActions.addControlMascara.type,
        addControlMascara,
    );
    yield takeLatest(
        actions.administracion.catalogos.controlMascaraActions.updateControlMascara.type,
        updateControlMascara,
    );
    yield takeLatest(
        actions.administracion.catalogos.controlMascaraActions.deleteControlMascara.type,
        deleteControlMascara,
    );
    yield takeLatest(
        actions.administracion.catalogos.controlMascaraActions.setUpdatetOrderColumns.type,
        setUpdatetOrderColumns,
    );
}
