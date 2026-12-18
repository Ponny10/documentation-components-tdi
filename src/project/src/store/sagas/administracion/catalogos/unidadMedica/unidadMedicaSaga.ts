import { call, put, select, takeLatest } from 'redux-saga/effects';
import type { PayloadAction } from '@reduxjs/toolkit';

import { actions } from 'store/slices';
import type { RootState } from 'store/index';
import type {
    _UnidadMedica,
    _UnidadMedicaResponse,
} from 'models/administracion/catalogos/unidadMedica';
import { unidadMedicaRequest } from './unidadMedicaRequest';
import type { _SchemaUnidadMedica } from 'pages/administracion/catalogos/unidadMedica/schemaUnidadMedica';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import { unidadMedicaMapper } from './unidadMedicaMapper';
import {
    getCatalogDependencies,
    getCatalogDependenciesValidation,
    getCatalogs,
} from '../baseCatalog/sagaCatalog';
import { apiCall } from 'src/utils/sagaUtils';

const pagination = (state: RootState) =>
    state.administracion.catalogos.unidadMedicaReducer.response.data.info;

function* getPreferences({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            unidadMedicaRequest.getPreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.unidadMedicaActions.setOrderColumns(
                    unidadMedicaMapper.fromApiOrderColumns(response.data),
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
        console.log('ERROR ORDERCOLUMNS UNIDAD MEDICA ', error);
    }
}

function* getSearchUnidadMedica({ payload }: PayloadAction<_RequestParamsSearch>) {
    try {
        const response: _ResponseApi<_ResponseApiData<_UnidadMedicaResponse>> = yield call(
            unidadMedicaRequest.search,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.unidadMedicaActions.getOrderColumns(
                    response.data.metadata.vista.id,
                ),
            );
            yield put(
                actions.administracion.catalogos.unidadMedicaActions.setSearchUnidadMedica(
                    unidadMedicaMapper.fromApi(response.data),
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
        console.log('ERROR EN SEARCH UNIDAD MEDICA ', error);
    }
}

function* addUnidadMedica({ payload }: PayloadAction<_SchemaUnidadMedica>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_UnidadMedicaResponse> | null = yield* apiCall(
        unidadMedicaRequest.add,
        payload,
    );
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Unidad médica agregado correctamente.',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.unidadMedicaActions.getSearchUnidadMedica({
                busqueda: '',
                page: currentPage,
                pageSize: pageSize,
            }),
        );
    }
}

function* updateUnidadMedica({
    payload,
}: PayloadAction<_UpdateRequestCatalog<_SchemaUnidadMedica>>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_UnidadMedicaResponse> | null = yield* apiCall(
        unidadMedicaRequest.update,
        payload,
    );
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Unidad médica actualizado correctamente.',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.unidadMedicaActions.getSearchUnidadMedica({
                busqueda: '',
                page: currentPage,
                pageSize: pageSize,
            }),
        );
    }
}

function* deleteUnidadMedica({ payload }: PayloadAction<number>) {
    try {
        const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
        const response: _ResponseApi<_UnidadMedicaResponse> = yield call(
            unidadMedicaRequest.delete,
            payload,
        );
        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Unidad médica eliminado correctamente.',
                    type: 'success',
                }),
            );
            yield put(
                actions.administracion.catalogos.unidadMedicaActions.getSearchUnidadMedica({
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
        console.log('FALLO AL ELIMINAR Unidad Médica ', error);
    }
}

function* setUpdatetOrderColumns({ payload }: PayloadAction<_OrderColumnsRequest[]>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            unidadMedicaRequest.updatePreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.unidadMedicaActions.getOrderColumns(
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
        console.log('ERROR ACTUALIZAR PREFERENCIAS UNIDAD MEDICA', error);
    }
}

export function* watchUnidadMedicaSagas() {
    yield takeLatest(
        actions.administracion.catalogos.unidadMedicaActions.getCatalogDependencies.type,
        getCatalogDependencies(
            actions.administracion.catalogos.unidadMedicaActions.setCatalogDependencies,
        ),
    );
    yield takeLatest(
        actions.administracion.catalogos.unidadMedicaActions.getCatalogDependenciesValidation.type,
        getCatalogDependenciesValidation(
            actions.administracion.catalogos.unidadMedicaActions.setCatalogDependenciesValidation,
        ),
    );
    yield takeLatest(
        actions.administracion.catalogos.unidadMedicaActions.getCatalogs.type,
        getCatalogs,
    );
    yield takeLatest(
        actions.administracion.catalogos.unidadMedicaActions.getOrderColumns.type,
        getPreferences,
    );
    yield takeLatest(
        actions.administracion.catalogos.unidadMedicaActions.setUpdatetOrderColumns.type,
        setUpdatetOrderColumns,
    );
    yield takeLatest(
        actions.administracion.catalogos.unidadMedicaActions.getSearchUnidadMedica.type,
        getSearchUnidadMedica,
    );
    yield takeLatest(
        actions.administracion.catalogos.unidadMedicaActions.addUnidadMedica.type,
        addUnidadMedica,
    );
    yield takeLatest(
        actions.administracion.catalogos.unidadMedicaActions.updateUnidadMedica.type,
        updateUnidadMedica,
    );
    yield takeLatest(
        actions.administracion.catalogos.unidadMedicaActions.deleteUnidadMedica.type,
        deleteUnidadMedica,
    );
}
