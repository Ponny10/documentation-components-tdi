import { call, put, select, takeLatest } from 'redux-saga/effects';
import type { PayloadAction } from '@reduxjs/toolkit';

import { actions } from 'store/slices';
import type { RootState } from 'store/index';
import { paisRequest } from './paisRequest';
import type { _Pais, _PaisResponse } from 'models/administracion/catalogos/pais';
import type { _SchemaPais } from 'pages/administracion/catalogos/pais/schemaPais';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import { paisMapper } from './paisMapper';
import { apiCall } from 'src/utils/sagaUtils';

const pagination = (state: RootState) =>
    state.administracion.catalogos.paisReducer.response.data.info;

function* getPreferences({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            paisRequest.getPreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.paisActions.setOrderColumns(
                    paisMapper.fromApiOrderColumns(response.data),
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
        console.log('ERROR ORDERCOLUMNS PAIS ', error);
    }
}

function* getSearchPais({ payload }: PayloadAction<_RequestParamsSearch>) {
    try {
        const response: _ResponseApi<_ResponseApiData<_PaisResponse>> = yield call(
            paisRequest.search,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.paisActions.getOrderColumns(
                    response.data.metadata.vista.id,
                ),
            );
            yield put(
                actions.administracion.catalogos.paisActions.setSearchPais(
                    paisMapper.fromApi(response.data),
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
        console.log('ERROR EN SEARCH PAIS ', error);
    }
}

function* addPais({ payload }: PayloadAction<_SchemaPais>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_PaisResponse> | null = yield* apiCall(
        paisRequest.add,
        paisMapper.toApi(payload),
    );
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Pais agregado correctamente.',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.paisActions.getSearchPais({
                busqueda: '',
                page: currentPage,
                pageSize: pageSize,
            }),
        );
    }
}

function* updatePais({ payload }: PayloadAction<_UpdateRequestCatalog<_SchemaPais>>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_PaisResponse> | null = yield* apiCall(paisRequest.update, {
        catalogItemId: payload.catalogItemId,
        ...paisMapper.toApi(payload),
    });
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Pais actualizado correctamente.',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.paisActions.getSearchPais({
                busqueda: '',
                page: currentPage,
                pageSize: pageSize,
            }),
        );
    }
}

function* deletePais({ payload }: PayloadAction<number>) {
    try {
        const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
        const response: _ResponseApi<_PaisResponse> = yield call(paisRequest.delete, payload);
        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Pais eliminado correctamente.',
                    type: 'success',
                }),
            );
            yield put(
                actions.administracion.catalogos.paisActions.getSearchPais({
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
        console.log('FALLO AL ELIMINAR PAIS ', error);
    }
}

function* setUpdatetOrderColumns({ payload }: PayloadAction<_OrderColumnsRequest[]>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            paisRequest.updatePreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.paisActions.getOrderColumns(payload[0].vistaId),
            );
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Actualizado correctamente preferencias de columnas',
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

export function* watchPaisSagas() {
    yield takeLatest(
        actions.administracion.catalogos.paisActions.getOrderColumns.type,
        getPreferences,
    );
    yield takeLatest(
        actions.administracion.catalogos.paisActions.getSearchPais.type,
        getSearchPais,
    );
    yield takeLatest(actions.administracion.catalogos.paisActions.addPais.type, addPais);
    yield takeLatest(actions.administracion.catalogos.paisActions.updatePais.type, updatePais);
    yield takeLatest(actions.administracion.catalogos.paisActions.deletePais.type, deletePais);
    yield takeLatest(
        actions.administracion.catalogos.paisActions.setUpdatetOrderColumns.type,
        setUpdatetOrderColumns,
    );
}
