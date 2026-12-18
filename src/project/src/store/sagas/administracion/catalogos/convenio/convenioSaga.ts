import { call, put, select, takeLatest } from 'redux-saga/effects';
import type { PayloadAction } from '@reduxjs/toolkit';

import { actions } from 'store/slices';
import type { RootState } from 'store/index';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import { convenioRequest } from './convenioRequest';
import { convenioMapper } from './convenioMapper';
import type { _ConvenioResponse } from 'models/administracion/catalogos/convenio';
import type { _SchemaConvenio } from 'pages/administracion/catalogos/convenio/schemaConvenio';
import { apiCall } from 'src/utils/sagaUtils';

const pagination = (state: RootState) =>
    state.administracion.catalogos.convenioReducer.response.data.info;

function* getPreferences({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            convenioRequest.getPreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.convenioActions.setOrderColumns(
                    convenioMapper.fromApiOrderColumns(response.data),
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
        console.log('ERROR ORDERCOLUMNS CONVENIO ', error);
    }
}

function* getSearchConvenio({ payload }: PayloadAction<_RequestParamsSearch>) {
    try {
        const response: _ResponseApi<_ResponseApiData<_ConvenioResponse>> = yield call(
            convenioRequest.search,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.convenioActions.getOrderColumns(
                    response.data.metadata.vista.id,
                ),
            );
            yield put(
                actions.administracion.catalogos.convenioActions.setSearchConvenio(
                    convenioMapper.fromApi(response.data),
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
        console.log('ERROR EN SEARCH CONVENIO ', error);
    }
}

function* addConvenio({ payload }: PayloadAction<_SchemaConvenio>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_ConvenioResponse> | null = yield* apiCall(
        convenioRequest.add,
        convenioMapper.toApi(payload),
    );
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Convenio agregado correctamente.',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.convenioActions.getSearchConvenio({
                busqueda: '',
                page: currentPage,
                pageSize: pageSize,
            }),
        );
    }
}

function* updateConvenio({ payload }: PayloadAction<_UpdateRequestCatalog<_SchemaConvenio>>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_ConvenioResponse> | null = yield* apiCall(
        convenioRequest.update,
        {
            catalogItemId: payload.catalogItemId,
            ...convenioMapper.toApi(payload),
        },
    );
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Convenio actualizado correctamente.',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.convenioActions.getSearchConvenio({
                busqueda: '',
                page: currentPage,
                pageSize: pageSize,
            }),
        );
    }
}

function* deleteConvenio({ payload }: PayloadAction<number>) {
    try {
        const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
        const response: _ResponseApi<_ConvenioResponse> = yield call(
            convenioRequest.delete,
            payload,
        );
        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Convenio eliminado correctamente.',
                    type: 'success',
                }),
            );
            yield put(
                actions.administracion.catalogos.convenioActions.getSearchConvenio({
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
        console.log('FALLO AL ELIMINAR CONVENIO ', error);
    }
}

function* setUpdatetOrderColumns({ payload }: PayloadAction<_OrderColumnsRequest[]>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            convenioRequest.updatePreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.convenioActions.getOrderColumns(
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
        console.log('ERROR ACTUALIZAR PREFERENCIAS CONVENIO', error);
    }
}

export function* watchConvenioSagas() {
    yield takeLatest(
        actions.administracion.catalogos.convenioActions.getOrderColumns.type,
        getPreferences,
    );
    yield takeLatest(
        actions.administracion.catalogos.convenioActions.getSearchConvenio.type,
        getSearchConvenio,
    );
    yield takeLatest(
        actions.administracion.catalogos.convenioActions.addConvenio.type,
        addConvenio,
    );
    yield takeLatest(
        actions.administracion.catalogos.convenioActions.updateConvenio.type,
        updateConvenio,
    );
    yield takeLatest(
        actions.administracion.catalogos.convenioActions.deleteConvenio.type,
        deleteConvenio,
    );
    yield takeLatest(
        actions.administracion.catalogos.convenioActions.setUpdatetOrderColumns.type,
        setUpdatetOrderColumns,
    );
}
