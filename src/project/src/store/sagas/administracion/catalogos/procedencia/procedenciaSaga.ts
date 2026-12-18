import { call, put, select, takeLatest } from 'redux-saga/effects';
import type { PayloadAction } from '@reduxjs/toolkit';

import { actions } from 'store/slices';
import type { RootState } from 'store/index';
import { procedenciaRequest } from './procedenciaRequest';
import type {
    _Procedencia,
    _ProcedenciaResponse,
} from 'models/administracion/catalogos/procedencia';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import { procedenciaMapper } from './procedenciaMapper';
import type { _SchemaProcedencia } from 'pages/administracion/catalogos/procedencia/schemaProcedencia';
import { apiCall } from 'src/utils/sagaUtils';

const pagination = (state: RootState) =>
    state.administracion.catalogos.procedenciaReducer.response.data.info;

function* getPreferences({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            procedenciaRequest.getPreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.procedenciaActions.setOrderColumns(
                    procedenciaMapper.fromApiOrderColumns(response.data),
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
        console.log('ERROR ORDERCOLUMNS PROCEDENCIA ', error);
    }
}

function* getSearchProcedencia({ payload }: PayloadAction<_RequestParamsSearch>) {
    try {
        const response: _ResponseApi<_ResponseApiData<_ProcedenciaResponse>> = yield call(
            procedenciaRequest.search,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.procedenciaActions.getOrderColumns(
                    response.data.metadata.vista.id,
                ),
            );
            yield put(
                actions.administracion.catalogos.procedenciaActions.setSearchProcedencia(
                    procedenciaMapper.fromApi(response.data),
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
        console.log('ERROR EN SEARCH PROCEDENCIA ', error);
    }
}

function* addProcedencia({ payload }: PayloadAction<_SchemaProcedencia>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_ProcedenciaResponse> | null = yield* apiCall(
        procedenciaRequest.add,
        procedenciaMapper.toApi(payload),
    );
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Procedencia agregado correctamente.',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.procedenciaActions.getSearchProcedencia({
                busqueda: '',
                page: currentPage,
                pageSize: pageSize,
            }),
        );
    }
}

function* updateProcedencia({ payload }: PayloadAction<_UpdateRequestCatalog<_SchemaProcedencia>>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_ProcedenciaResponse> | null = yield* apiCall(
        procedenciaRequest.update,
        {
            catalogItemId: payload.catalogItemId,
            ...procedenciaMapper.toApi(payload),
        },
    );
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Procedencia actualizado correctamente.',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.procedenciaActions.getSearchProcedencia({
                busqueda: '',
                page: currentPage,
                pageSize: pageSize,
            }),
        );
    }
}

function* deleteProcedencia({ payload }: PayloadAction<number>) {
    try {
        const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
        const response: _ResponseApi<_ProcedenciaResponse> = yield call(
            procedenciaRequest.delete,
            payload,
        );
        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Procedencia eliminado correctamente.',
                    type: 'success',
                }),
            );
            yield put(
                actions.administracion.catalogos.procedenciaActions.getSearchProcedencia({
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
        console.log('FALLO AL ELIMINAR PROCEDENCIA ', error);
    }
}

function* setUpdatetOrderColumns({ payload }: PayloadAction<_OrderColumnsRequest[]>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            procedenciaRequest.updatePreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.procedenciaActions.getOrderColumns(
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
        console.log('ERROR ACTUALIZAR PREFERENCIAS PROCEDENCIA', error);
    }
}

export function* watchProcedenciaSagas() {
    yield takeLatest(
        actions.administracion.catalogos.procedenciaActions.getOrderColumns.type,
        getPreferences,
    );
    yield takeLatest(
        actions.administracion.catalogos.procedenciaActions.getSearchProcedencia.type,
        getSearchProcedencia,
    );
    yield takeLatest(
        actions.administracion.catalogos.procedenciaActions.addProcedencia.type,
        addProcedencia,
    );
    yield takeLatest(
        actions.administracion.catalogos.procedenciaActions.updateProcedencia.type,
        updateProcedencia,
    );
    yield takeLatest(
        actions.administracion.catalogos.procedenciaActions.deleteProcedencia.type,
        deleteProcedencia,
    );
    yield takeLatest(
        actions.administracion.catalogos.procedenciaActions.setUpdatetOrderColumns.type,
        setUpdatetOrderColumns,
    );
}
