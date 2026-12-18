import { call, put, select, takeLatest } from 'redux-saga/effects';
import type { PayloadAction } from '@reduxjs/toolkit';

import { actions } from 'store/slices';
import { conexionUnidadMedicaMapper } from './conexionUnidadMedicaMapper';
import { conexionUnidadMedicaRequest } from './conexionUnidadMedicaRequest';
import type { _ConexionUnidadMedicaResponse } from 'models/administracion/catalogos/conexionUnidadMedica';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import type { _SchemaConexionUnidadMedica } from 'pages/administracion/catalogos/conexionUnidadMedica/schemaConexionUnidadMedica';
import type { RootState } from 'store/index';
import {
    getCatalogDependencies,
    getCatalogDependenciesValidation,
    getCatalogs,
} from '../baseCatalog/sagaCatalog';
import { apiCall } from 'src/utils/sagaUtils';

const pagination = (state: RootState) =>
    state.administracion.catalogos.conexionUnidadMedicaReducer.response.data.info;

function* getPreferences({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            conexionUnidadMedicaRequest.getPreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.conexionUnidadMedicaActions.setOrderColumns(
                    conexionUnidadMedicaMapper.fromApiOrderColumns(response.data),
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
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Error al obtener las preferencias',
                type: 'error',
            }),
        );
    }
}

function* getSearchConexionUnidadMedica({ payload }: PayloadAction<_RequestParamsSearch>) {
    try {
        const response: _ResponseApi<_ResponseApiData<_ConexionUnidadMedicaResponse>> = yield call(
            conexionUnidadMedicaRequest.search,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.conexionUnidadMedicaActions.getOrderColumns(
                    response.data.metadata.vista.id,
                ),
            );
            yield put(
                actions.administracion.catalogos.conexionUnidadMedicaActions.setSearchConexionUnidadMedica(
                    conexionUnidadMedicaMapper.fromApi(response.data),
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
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Error al buscar la conexión de unidad médica',
                type: 'error',
            }),
        );
    }
}

function* addConexionUnidadMedica({ payload }: PayloadAction<_SchemaConexionUnidadMedica>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_ConexionUnidadMedicaResponse> | null = yield* apiCall(
        conexionUnidadMedicaRequest.add,
        payload,
    );
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Conexión de unidad médica agregada correctamente',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.conexionUnidadMedicaActions.getSearchConexionUnidadMedica(
                {
                    busqueda: '',
                    page: currentPage,
                    pageSize,
                },
            ),
        );
    }
}

function* updateConexionUnidadMedica({
    payload,
}: PayloadAction<_UpdateRequestCatalog<_SchemaConexionUnidadMedica>>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_ConexionUnidadMedicaResponse> | null = yield* apiCall(
        conexionUnidadMedicaRequest.update,
        payload,
    );
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Conexión de unidad médica actualizada correctamente',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.conexionUnidadMedicaActions.getSearchConexionUnidadMedica(
                {
                    busqueda: '',
                    page: currentPage,
                    pageSize,
                },
            ),
        );
    }
}

function* deleteConexionUnidadMedica({ payload }: PayloadAction<number>) {
    try {
        const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
        const response: _ResponseApi<_ConexionUnidadMedicaResponse> = yield call(
            conexionUnidadMedicaRequest.delete,
            payload,
        );
        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Conexión de unidad médica eliminada correctamente',
                    type: 'success',
                }),
            );
            yield put(
                actions.administracion.catalogos.conexionUnidadMedicaActions.getSearchConexionUnidadMedica(
                    {
                        busqueda: '',
                        page: currentPage,
                        pageSize,
                    },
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
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Error al eliminar la conexión de unidad médica',
                type: 'error',
            }),
        );
    }
}

function* setUpdatetOrderColumns({ payload }: PayloadAction<_OrderColumnsRequest[]>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            conexionUnidadMedicaRequest.updatePreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.conexionUnidadMedicaActions.getOrderColumns(
                    payload[0].vistaId,
                ),
            );
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Preferencias de columnas actualizadas correctamente',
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
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Error al actualizar las preferencias de columnas',
                type: 'error',
            }),
        );
    }
}

export function* watchConexionUnidadMedicaSaga() {
    yield takeLatest(
        actions.administracion.catalogos.conexionUnidadMedicaActions.getCatalogDependencies.type,
        getCatalogDependencies(
            actions.administracion.catalogos.conexionUnidadMedicaActions.setCatalogDependencies,
        ),
    );
    yield takeLatest(
        actions.administracion.catalogos.conexionUnidadMedicaActions
            .getCatalogDependenciesValidation.type,
        getCatalogDependenciesValidation(
            actions.administracion.catalogos.conexionUnidadMedicaActions
                .setCatalogDependenciesValidation,
        ),
    );
    yield takeLatest(
        actions.administracion.catalogos.conexionUnidadMedicaActions.getCatalogs.type,
        getCatalogs,
    );
    yield takeLatest(
        actions.administracion.catalogos.conexionUnidadMedicaActions.getOrderColumns.type,
        getPreferences,
    );
    yield takeLatest(
        actions.administracion.catalogos.conexionUnidadMedicaActions.setUpdatetOrderColumns.type,
        setUpdatetOrderColumns,
    );
    yield takeLatest(
        actions.administracion.catalogos.conexionUnidadMedicaActions.getSearchConexionUnidadMedica
            .type,
        getSearchConexionUnidadMedica,
    );
    yield takeLatest(
        actions.administracion.catalogos.conexionUnidadMedicaActions.addConexionUnidadMedica.type,
        addConexionUnidadMedica,
    );
    yield takeLatest(
        actions.administracion.catalogos.conexionUnidadMedicaActions.updateConexionUnidadMedica
            .type,
        updateConexionUnidadMedica,
    );
    yield takeLatest(
        actions.administracion.catalogos.conexionUnidadMedicaActions.deleteConexionUnidadMedica
            .type,
        deleteConexionUnidadMedica,
    );
}
