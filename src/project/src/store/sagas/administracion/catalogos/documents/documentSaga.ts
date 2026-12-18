import type { PayloadAction } from '@reduxjs/toolkit';
import { call, put, select, takeLatest } from 'redux-saga/effects';

import { actions } from 'store/slices';
import type { RootState } from 'store/index';
import { documentRequest } from './documentRequest';
import type { _Documento, _DocumentoResponse } from 'models/administracion/catalogos/documentos';
import type { _SchemaDocument } from 'pages/administracion/catalogos/documentos/schemaDocument';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import { documentMapper } from './documentMapper';
import { apiCall } from 'src/utils/sagaUtils';

const pagination = (state: RootState) =>
    state.administracion.catalogos.documentosReducer.response.data.info;

function* getPreferences({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            documentRequest.getPreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.documentosActions.setOrderColumns(
                    documentMapper.fromApiOrderColumns(response.data),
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
        console.log('ERROR ORDERCOLUMNS Document ', error);
    }
}

function* getSearchDocument({ payload }: PayloadAction<_RequestParamsSearch>) {
    try {
        const response: _ResponseApi<_ResponseApiData<_DocumentoResponse>> = yield call(
            documentRequest.search,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.documentosActions.getOrderColumns(
                    response.data.metadata.vista.id,
                ),
            );
            yield put(
                actions.administracion.catalogos.documentosActions.setSearchDocument(
                    documentMapper.fromApi(response.data),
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
        console.log('ERROR EN SEARCH Document ', error);
    }
}

function* addDocument({ payload }: PayloadAction<_SchemaDocument>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_DocumentoResponse> | null = yield* apiCall(
        documentRequest.add,
        documentMapper.toApi(payload),
    );
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Document agregado correctamente.',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.documentosActions.getSearchDocument({
                busqueda: '',
                page: currentPage,
                pageSize: pageSize,
            }),
        );
    }
}

function* updateDocument({ payload }: PayloadAction<_UpdateRequestCatalog<_SchemaDocument>>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_DocumentoResponse> | null = yield* apiCall(
        documentRequest.update,
        {
            catalogItemId: payload.catalogItemId,
            ...documentMapper.toApi(payload),
        },
    );
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Document actualizado correctamente.',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.documentosActions.getSearchDocument({
                busqueda: '',
                page: currentPage,
                pageSize: pageSize,
            }),
        );
    }
}

function* deleteDocument({ payload }: PayloadAction<number>) {
    try {
        const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
        const response: _ResponseApi<_DocumentoResponse> = yield call(
            documentRequest.delete,
            payload,
        );
        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Document eliminado correctamente.',
                    type: 'success',
                }),
            );
            yield put(
                actions.administracion.catalogos.documentosActions.getSearchDocument({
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
        console.log('FALLO AL ELIMINAR Document ', error);
    }
}

function* setUpdatetOrderColumns({ payload }: PayloadAction<_OrderColumnsRequest[]>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            documentRequest.updatePreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.documentosActions.getOrderColumns(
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

export function* watchDocumentsSagas() {
    yield takeLatest(
        actions.administracion.catalogos.documentosActions.getOrderColumns.type,
        getPreferences,
    );
    yield takeLatest(
        actions.administracion.catalogos.documentosActions.getSearchDocument.type,
        getSearchDocument,
    );
    yield takeLatest(
        actions.administracion.catalogos.documentosActions.addDocument.type,
        addDocument,
    );
    yield takeLatest(
        actions.administracion.catalogos.documentosActions.updateDocument.type,
        updateDocument,
    );
    yield takeLatest(
        actions.administracion.catalogos.documentosActions.deleteDocument.type,
        deleteDocument,
    );
    yield takeLatest(
        actions.administracion.catalogos.documentosActions.setUpdatetOrderColumns.type,
        setUpdatetOrderColumns,
    );
}
