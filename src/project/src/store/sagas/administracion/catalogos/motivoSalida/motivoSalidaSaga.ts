import { call, put, select, takeLatest } from 'redux-saga/effects';
import type { PayloadAction } from '@reduxjs/toolkit';

import { actions } from 'store/slices';
import type { RootState } from 'store/index';
import { motivoSalidaRequest } from './motivoSalidaRequest';
import type {
    _MotivoSalida,
    _MotivoSalidaResponse,
} from 'models/administracion/catalogos/motivoSalida';
import type { _SchemaMotivoSalida } from 'pages/administracion/catalogos/motivoSalida/schemaMotivoSalida';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import { motivoSalidaMapper } from './motivoSalidaMapper';
import {
    getCatalogDependencies,
    getCatalogDependenciesValidation,
    getCatalogs,
} from '../baseCatalog/sagaCatalog';
import { apiCall } from 'src/utils/sagaUtils';

const pagination = (state: RootState) =>
    state.administracion.catalogos.motivoSalidaReducer.response.data.info;

function* getPreferences({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            motivoSalidaRequest.getPreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.motivoSalidaActions.setOrderColumns(
                    motivoSalidaMapper.fromApiOrderColumns(response.data),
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
        console.log('ERROR ORDERCOLUMNS MOTIVO SALIDA ', error);
    }
}

function* getSearchMotivoSalida({ payload }: PayloadAction<_RequestParamsSearch>) {
    try {
        const response: _ResponseApi<_ResponseApiData<_MotivoSalidaResponse>> = yield call(
            motivoSalidaRequest.search,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.motivoSalidaActions.getOrderColumns(
                    response.data.metadata.vista.id,
                ),
            );
            yield put(
                actions.administracion.catalogos.motivoSalidaActions.setSearchMotivoSalida(
                    motivoSalidaMapper.fromApi(response.data),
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
        console.log('ERROR EN SEARCH MOTIVO SALIDA ', error);
    }
}

function* addMotivoSalida({ payload }: PayloadAction<_SchemaMotivoSalida>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_MotivoSalidaResponse> | null = yield* apiCall(
        motivoSalidaRequest.add,
        payload,
    );
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Motivo salida agregado correctamente.',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.motivoSalidaActions.getSearchMotivoSalida({
                busqueda: '',
                page: currentPage,
                pageSize: pageSize,
            }),
        );
    }
}

function* updateMotivoSalida({
    payload,
}: PayloadAction<_UpdateRequestCatalog<_SchemaMotivoSalida>>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_MotivoSalidaResponse> | null = yield* apiCall(
        motivoSalidaRequest.update,
        payload,
    );
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Motivo salida actualizado correctamente.',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.motivoSalidaActions.getSearchMotivoSalida({
                busqueda: '',
                page: currentPage,
                pageSize: pageSize,
            }),
        );
    }
}

function* deleteMotivoSalida({ payload }: PayloadAction<number>) {
    try {
        const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
        const response: _ResponseApi<_MotivoSalidaResponse> = yield call(
            motivoSalidaRequest.delete,
            payload,
        );
        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Motivo Salida eliminado correctamente.',
                    type: 'success',
                }),
            );
            yield put(
                actions.administracion.catalogos.motivoSalidaActions.getSearchMotivoSalida({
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
        console.log('FALLO AL ELIMINAR MOTIVO SALIDA ', error);
    }
}

function* setUpdatetOrderColumns({ payload }: PayloadAction<_OrderColumnsRequest[]>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            motivoSalidaRequest.updatePreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.motivoSalidaActions.getOrderColumns(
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
        console.log('ERROR ACTUALIZAR PREFERENCIAS MOTIVO SALIDA', error);
    }
}

export function* watchMotivoSalidaSagas() {
    yield takeLatest(
        actions.administracion.catalogos.motivoSalidaActions.getCatalogDependencies.type,
        getCatalogDependencies(
            actions.administracion.catalogos.motivoSalidaActions.setCatalogDependencies,
        ),
    );
    yield takeLatest(
        actions.administracion.catalogos.motivoSalidaActions.getCatalogDependenciesValidation.type,
        getCatalogDependenciesValidation(
            actions.administracion.catalogos.motivoSalidaActions.setCatalogDependenciesValidation,
        ),
    );
    yield takeLatest(
        actions.administracion.catalogos.motivoSalidaActions.getCatalogs.type,
        getCatalogs,
    );
    yield takeLatest(
        actions.administracion.catalogos.motivoSalidaActions.getOrderColumns.type,
        getPreferences,
    );
    yield takeLatest(
        actions.administracion.catalogos.motivoSalidaActions.setUpdatetOrderColumns.type,
        setUpdatetOrderColumns,
    );
    yield takeLatest(
        actions.administracion.catalogos.motivoSalidaActions.getSearchMotivoSalida.type,
        getSearchMotivoSalida,
    );
    yield takeLatest(
        actions.administracion.catalogos.motivoSalidaActions.addMotivoSalida.type,
        addMotivoSalida,
    );
    yield takeLatest(
        actions.administracion.catalogos.motivoSalidaActions.updateMotivoSalida.type,
        updateMotivoSalida,
    );
    yield takeLatest(
        actions.administracion.catalogos.motivoSalidaActions.deleteMotivoSalida.type,
        deleteMotivoSalida,
    );
}
