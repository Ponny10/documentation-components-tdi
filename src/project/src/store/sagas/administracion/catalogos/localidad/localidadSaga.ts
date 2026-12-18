import { call, put, select, takeLatest } from 'redux-saga/effects';
import type { PayloadAction } from '@reduxjs/toolkit';

import { actions } from 'store/slices';
import type { RootState } from 'store/index';
import {
    getCatalogDependencies,
    getCatalogDependenciesValidation,
    getCatalogs,
} from '../baseCatalog/sagaCatalog';
import { localidadMapper } from './localidadMapper';
import { localidadRequest } from './localidadRequest';
import { municipioRequest } from '../municipio/municipioRequest';
import type {
    _Localidad,
    _LocalidadResponse,
    _StateRequestParamsSearch,
} from 'models/administracion/catalogos/localidad';
import type { _SchemaLocalidad } from 'pages/administracion/catalogos/localidad/schemaLocalidad';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import { apiCall } from 'src/utils/sagaUtils';

const pagination = (state: RootState) =>
    state.administracion.catalogos.localidadReducer.response.data.info;
const municipio = (state: RootState) =>
    state.administracion.catalogos.localidadReducer.response.data.results[0].idMunicipio;

function* getPreferences({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            localidadRequest.getPreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.localidadActions.setOrderColumns(
                    localidadMapper.fromApiOrderColumns(response.data),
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
        console.log('ERROR ORDERCOLUMNS LOCALIDAD ', error);
    }
}

function* getSearchLocalidad({ payload }: PayloadAction<_StateRequestParamsSearch>) {
    try {
        const response: _ResponseApi<_ResponseApiData<_LocalidadResponse>> = yield call(
            localidadRequest.search,
            { ...payload, parentId: payload.municipioId },
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.localidadActions.getOrderColumns(
                    response.data.metadata.vista.id,
                ),
            );
            yield put(
                actions.administracion.catalogos.localidadActions.setSearchLocalidad(
                    localidadMapper.fromApi(response.data),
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
        console.log('ERROR EN SEARCH LOCALIDAD ', error);
    }
}

function* addLocalidad({ payload }: PayloadAction<_SchemaLocalidad>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const municipioId: number = yield select(municipio);
    const response: _ResponseApi<_LocalidadResponse> | null = yield* apiCall(
        localidadRequest.add,
        payload,
    );
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Localidad agregado correctamente.',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.localidadActions.getSearchLocalidad({
                municipioId,
                busqueda: '',
                page: currentPage,
                pageSize: pageSize,
            }),
        );
    }
}

function* updateLocalidad({ payload }: PayloadAction<_UpdateRequestCatalog<_SchemaLocalidad>>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const municipioId: number = yield select(municipio);
    const response: _ResponseApi<_LocalidadResponse> | null = yield* apiCall(
        localidadRequest.update,
        payload,
    );
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Localidad actualizado correctamente.',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.localidadActions.getSearchLocalidad({
                municipioId,
                busqueda: '',
                page: currentPage,
                pageSize: pageSize,
            }),
        );
    }
}

function* deleteLocalidad({ payload }: PayloadAction<number>) {
    try {
        const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
        const municipioId: number = yield select(municipio);
        const response: _ResponseApi<_LocalidadResponse> = yield call(
            localidadRequest.delete,
            payload,
        );
        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Localidad eliminado correctamente.',
                    type: 'success',
                }),
            );
            yield put(
                actions.administracion.catalogos.localidadActions.getSearchLocalidad({
                    municipioId,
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
        console.log('FALLO AL ELIMINAR LOCALIDAD ', error);
    }
}

function* setUpdatetOrderColumns({ payload }: PayloadAction<_OrderColumnsRequest[]>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            municipioRequest.updatePreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.localidadActions.getOrderColumns(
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
        console.log('ERROR ACTUALIZAR PREFERENCIAS ', error);
    }
}

export function* watchLocalidadSagas() {
    yield takeLatest(
        actions.administracion.catalogos.localidadActions.getCatalogDependencies.type,
        getCatalogDependencies(
            actions.administracion.catalogos.localidadActions.setCatalogDependencies,
        ),
    );
    yield takeLatest(
        actions.administracion.catalogos.localidadActions.getCatalogDependenciesValidation.type,
        getCatalogDependenciesValidation(
            actions.administracion.catalogos.localidadActions.setCatalogDependenciesValidation,
        ),
    );
    yield takeLatest(
        actions.administracion.catalogos.localidadActions.getCatalogs.type,
        getCatalogs,
    );
    yield takeLatest(
        actions.administracion.catalogos.localidadActions.getOrderColumns.type,
        getPreferences,
    );
    yield takeLatest(
        actions.administracion.catalogos.localidadActions.setUpdatetOrderColumns.type,
        setUpdatetOrderColumns,
    );
    yield takeLatest(
        actions.administracion.catalogos.localidadActions.getSearchLocalidad.type,
        getSearchLocalidad,
    );
    yield takeLatest(
        actions.administracion.catalogos.localidadActions.addLocalidad.type,
        addLocalidad,
    );
    yield takeLatest(
        actions.administracion.catalogos.localidadActions.updateLocalidad.type,
        updateLocalidad,
    );
    yield takeLatest(
        actions.administracion.catalogos.localidadActions.deleteLocalidad.type,
        deleteLocalidad,
    );
}
