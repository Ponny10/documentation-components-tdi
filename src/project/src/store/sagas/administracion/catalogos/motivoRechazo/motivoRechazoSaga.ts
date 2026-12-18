import { call, put, select, takeLatest } from 'redux-saga/effects';
import type { PayloadAction } from '@reduxjs/toolkit';

import { actions } from 'store/slices';
import type { RootState } from 'store/index';
import {
    getCatalogDependencies,
    getCatalogDependenciesValidation,
    getCatalogs,
} from '../baseCatalog/sagaCatalog';
import { motivoRechazoMapper } from './motivoRechazoMapper';
import { motivoRechazoRequest } from './motivoRechazoRequest';
import type {
    _MotivoRechazo,
    _MotivoRechazoResponse,
} from 'models/administracion/catalogos/motivoRechazo';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import type { _SchemaMotivoRechazo } from 'pages/administracion/catalogos/motivoRechazo/schemaMotivoRechazo';
import { apiCall } from 'src/utils/sagaUtils';

const pagination = (state: RootState) =>
    state.administracion.catalogos.motivoRechazoReducer.response.data.info;

function* getPreferences({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            motivoRechazoRequest.getPreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.motivoRechazoActions.setOrderColumns(
                    motivoRechazoMapper.fromApiOrderColumns(response.data),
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
        console.log('ERROR ORDERCOLUMNS MOTIVO RECHAZO ', error);
    }
}

function* getSearchMotivoRechazo({ payload }: PayloadAction<_RequestParamsSearch>) {
    try {
        const response: _ResponseApi<_ResponseApiData<_MotivoRechazoResponse>> = yield call(
            motivoRechazoRequest.search,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.motivoRechazoActions.getOrderColumns(
                    response.data.metadata.vista.id,
                ),
            );
            yield put(
                actions.administracion.catalogos.motivoRechazoActions.setSearchMotivoRechazo(
                    motivoRechazoMapper.fromApi(response.data),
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
        console.log('ERROR EN SEARCH MOTIVO RECHAZO ', error);
    }
}

function* addMotivoRechazo({ payload }: PayloadAction<_SchemaMotivoRechazo>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_MotivoRechazoResponse> | null = yield* apiCall(
        motivoRechazoRequest.add,
        payload,
    );
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Motivo rechazo agregado correctamente.',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.motivoRechazoActions.getSearchMotivoRechazo({
                busqueda: '',
                page: currentPage,
                pageSize: pageSize,
            }),
        );
    }
}

function* updateMotivoRechazo({
    payload,
}: PayloadAction<_UpdateRequestCatalog<_SchemaMotivoRechazo>>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_MotivoRechazoResponse> | null = yield* apiCall(
        motivoRechazoRequest.update,
        payload,
    );
    if (response) {
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Motivo rechazo actualizado correctamente.',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.motivoRechazoActions.getSearchMotivoRechazo({
                busqueda: '',
                page: currentPage,
                pageSize: pageSize,
            }),
        );
    }
}

function* deleteMotivoRechazo({ payload }: PayloadAction<number>) {
    try {
        const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
        const response: _ResponseApi<_MotivoRechazoResponse> = yield call(
            motivoRechazoRequest.delete,
            payload,
        );
        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Motivo rechazo eliminado correctamente.',
                    type: 'success',
                }),
            );
            yield put(
                actions.administracion.catalogos.motivoRechazoActions.getSearchMotivoRechazo({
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
        console.log('FALLO AL ELIMINAR MOTIVO RECHAZO ', error);
    }
}

function* setUpdatetOrderColumns({ payload }: PayloadAction<_OrderColumnsRequest[]>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            motivoRechazoRequest.updatePreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.motivoRechazoActions.getOrderColumns(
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
        console.log('ERROR ACTUALIZAR PREFERENCIAS MOTIVO RECHAZO', error);
    }
}

export function* watchMotivoRechazoSagas() {
    yield takeLatest(
        actions.administracion.catalogos.motivoRechazoActions.getCatalogDependencies.type,
        getCatalogDependencies(
            actions.administracion.catalogos.motivoRechazoActions.setCatalogDependencies,
        ),
    );
    yield takeLatest(
        actions.administracion.catalogos.motivoRechazoActions.getCatalogDependenciesValidation.type,
        getCatalogDependenciesValidation(
            actions.administracion.catalogos.motivoRechazoActions.setCatalogDependenciesValidation,
        ),
    );
    yield takeLatest(
        actions.administracion.catalogos.motivoRechazoActions.getCatalogs.type,
        getCatalogs,
    );
    yield takeLatest(
        actions.administracion.catalogos.motivoRechazoActions.getOrderColumns.type,
        getPreferences,
    );
    yield takeLatest(
        actions.administracion.catalogos.motivoRechazoActions.setUpdatetOrderColumns.type,
        setUpdatetOrderColumns,
    );
    yield takeLatest(
        actions.administracion.catalogos.motivoRechazoActions.getSearchMotivoRechazo.type,
        getSearchMotivoRechazo,
    );
    yield takeLatest(
        actions.administracion.catalogos.motivoRechazoActions.addMotivoRechazo.type,
        addMotivoRechazo,
    );
    yield takeLatest(
        actions.administracion.catalogos.motivoRechazoActions.updateMotivoRechazo.type,
        updateMotivoRechazo,
    );
    yield takeLatest(
        actions.administracion.catalogos.motivoRechazoActions.deleteMotivoRechazo.type,
        deleteMotivoRechazo,
    );
}
