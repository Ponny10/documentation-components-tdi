import { call, put, select, takeLatest } from 'redux-saga/effects';
import type { PayloadAction } from '@reduxjs/toolkit';

import { actions } from 'store/slices';
import type { RootState } from 'store/index';
import { seccionMapper } from './seccionMapper';
import { seccionRequest } from './seccionRequest';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import type { _SchemaSeccion } from 'pages/administracion/catalogos/seccion/schemaSeccion';
import type { _Seccion, _SeccionResponse } from 'models/administracion/catalogos/seccion';
import { apiCall } from 'src/utils/sagaUtils';

const pagination = (state: RootState) =>
    state.administracion.catalogos.seccionReducer.response.data.info;

function* getPreferences({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            seccionRequest.getPreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.seccionActions.setOrderColumns(
                    seccionMapper.fromApiOrderColumns(response.data),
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
        console.log('ERROR ORDERCOLUMNS SECCION ', error);
    }
}

function* getSearchSecciones({ payload }: PayloadAction<_RequestParamsSearch>) {
    try {
        const response: _ResponseApi<_ResponseApiData<_SeccionResponse>> = yield call(
            seccionRequest.search,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.seccionActions.getOrderColumns(
                    response.data.metadata.vista.id,
                ),
            );
            yield put(
                actions.administracion.catalogos.seccionActions.setSearchSecciones(
                    seccionMapper.fromApi(response.data),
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
        console.log('ERROR EN SEARCH SECCION ', error);
    }
}

function* addSeccion({ payload }: PayloadAction<_SchemaSeccion>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_SeccionResponse> | null = yield* apiCall(
        seccionRequest.add,
        seccionMapper.toApi(payload),
    );
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Sección agregado correctamente.',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.seccionActions.getSearchSecciones({
                busqueda: '',
                page: currentPage,
                pageSize: pageSize,
            }),
        );
    }
}

function* updateSeccion({ payload }: PayloadAction<_UpdateRequestCatalog<_SchemaSeccion>>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_SeccionResponse> | null = yield* apiCall(seccionRequest.update, {
        catalogItemId: payload.catalogItemId,
        ...seccionMapper.toApi(payload),
    });
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Sección actualizado correctamente.',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.seccionActions.getSearchSecciones({
                busqueda: '',
                page: currentPage,
                pageSize: pageSize,
            }),
        );
    }
}

function* deleteSeccion({ payload }: PayloadAction<number>) {
    try {
        const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
        const response: _ResponseApi<_SeccionResponse> = yield call(seccionRequest.delete, payload);
        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Sección eliminado correctamente.',
                    type: 'success',
                }),
            );
            yield put(
                actions.administracion.catalogos.seccionActions.getSearchSecciones({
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
        console.log('FALLO AL ELIMINAR SECCION ', error);
    }
}

function* setUpdatetOrderColumns({ payload }: PayloadAction<_OrderColumnsRequest[]>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            seccionRequest.updatePreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.seccionActions.getOrderColumns(payload[0].vistaId),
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
        console.log('ERROR ACTUALIZAR PREFERENCIAS SECCION', error);
    }
}

export function* watchSeccionSagas() {
    yield takeLatest(
        actions.administracion.catalogos.seccionActions.getOrderColumns.type,
        getPreferences,
    );
    yield takeLatest(
        actions.administracion.catalogos.seccionActions.getSearchSecciones.type,
        getSearchSecciones,
    );
    yield takeLatest(actions.administracion.catalogos.seccionActions.addSeccion.type, addSeccion);
    yield takeLatest(
        actions.administracion.catalogos.seccionActions.updateSeccion.type,
        updateSeccion,
    );
    yield takeLatest(
        actions.administracion.catalogos.seccionActions.deleteSeccion.type,
        deleteSeccion,
    );
    yield takeLatest(
        actions.administracion.catalogos.seccionActions.setUpdatetOrderColumns.type,
        setUpdatetOrderColumns,
    );
}
