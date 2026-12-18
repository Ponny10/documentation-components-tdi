import { call, put, select, takeLatest } from 'redux-saga/effects';
import type { PayloadAction } from '@reduxjs/toolkit';

import { actions } from 'store/slices';
import type { RootState } from 'store/index';
import { municipioRequest } from './municipioRequest';
import type {
    _Municipio,
    _MunicipioResponse,
    _StateRequestParamsSearch,
} from 'models/administracion/catalogos/municipio';
import type { _SchemaMunicipio } from 'pages/administracion/catalogos/municipio/schemaMunicipio';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import { municipioMapper } from './municipioMapper';
import {
    getCatalogDependencies,
    getCatalogDependenciesValidation,
    getCatalogs,
} from '../baseCatalog/sagaCatalog';
import { apiCall } from 'src/utils/sagaUtils';

const pagination = (state: RootState) =>
    state.administracion.catalogos.municipioReducer.response.data.info;
const states = (state: RootState) =>
    state.administracion.catalogos.municipioReducer.response.data.results[0].estadoId;

function* getPreferences({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            municipioRequest.getPreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.municipioActions.setOrderColumns(
                    municipioMapper.fromApiOrderColumns(response.data),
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
        console.log('ERROR ORDERCOLUMNS ANTICOAGULANTE ', error);
    }
}

function* getSearchMunicipio({ payload }: PayloadAction<_StateRequestParamsSearch>) {
    try {
        const response: _ResponseApi<_ResponseApiData<_MunicipioResponse>> = yield call(
            municipioRequest.search,
            { ...payload, parentId: payload.estadoId },
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.municipioActions.getOrderColumns(
                    response.data.metadata.vista.id,
                ),
            );
            yield put(
                actions.administracion.catalogos.municipioActions.setSearchMunicipio(
                    municipioMapper.fromApi(response.data),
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
        console.log('ERROR EN SEARCH MUNICIPIO ', error);
    }
}

function* addMunicipio({ payload }: PayloadAction<_SchemaMunicipio>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const estadoId: number = yield select(states);
    const response: _ResponseApi<_MunicipioResponse> | null = yield apiCall(
        municipioRequest.add,
        payload,
    );
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Municipio agregado correctamente.',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.municipioActions.getSearchMunicipio({
                estadoId,
                busqueda: '',
                page: currentPage,
                pageSize: pageSize,
            }),
        );
    }
}

function* updateMunicipio({ payload }: PayloadAction<_UpdateRequestCatalog<_SchemaMunicipio>>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const estadoId: number = yield select(states);
    const response: _ResponseApi<_MunicipioResponse> | null = yield* apiCall(
        municipioRequest.update,
        payload,
    );
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));

        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Municipio actualizado correctamente.',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.municipioActions.getSearchMunicipio({
                estadoId,
                busqueda: '',
                page: currentPage,
                pageSize: pageSize,
            }),
        );
    }
}

function* deleteMunicipio({ payload }: PayloadAction<number>) {
    try {
        const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
        const estadoId: number = yield select(states);
        const response: _ResponseApi<_MunicipioResponse> = yield call(
            municipioRequest.delete,
            payload,
        );
        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Municipio eliminado correctamente.',
                    type: 'success',
                }),
            );
            yield put(
                actions.administracion.catalogos.municipioActions.getSearchMunicipio({
                    estadoId,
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
        console.log('FALLO AL ELIMINAR MUNICIPIO ', error);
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
                actions.administracion.catalogos.municipioActions.getOrderColumns(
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

export function* watchMunicipioSagas() {
    yield takeLatest(
        actions.administracion.catalogos.municipioActions.getCatalogDependencies.type,
        getCatalogDependencies(
            actions.administracion.catalogos.municipioActions.setCatalogDependencies,
        ),
    );
    yield takeLatest(
        actions.administracion.catalogos.municipioActions.getCatalogDependenciesValidation.type,
        getCatalogDependenciesValidation(
            actions.administracion.catalogos.municipioActions.setCatalogDependenciesValidation,
        ),
    );
    yield takeLatest(
        actions.administracion.catalogos.municipioActions.getCatalogs.type,
        getCatalogs,
    );
    yield takeLatest(
        actions.administracion.catalogos.municipioActions.getOrderColumns.type,
        getPreferences,
    );
    yield takeLatest(
        actions.administracion.catalogos.municipioActions.setUpdatetOrderColumns.type,
        setUpdatetOrderColumns,
    );
    yield takeLatest(
        actions.administracion.catalogos.municipioActions.getSearchMunicipio.type,
        getSearchMunicipio,
    );
    yield takeLatest(
        actions.administracion.catalogos.municipioActions.addMunicipio.type,
        addMunicipio,
    );
    yield takeLatest(
        actions.administracion.catalogos.municipioActions.updateMunicipio.type,
        updateMunicipio,
    );
    yield takeLatest(
        actions.administracion.catalogos.municipioActions.deleteMunicipio.type,
        deleteMunicipio,
    );
}
