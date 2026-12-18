import { call, put, select, takeLatest } from 'redux-saga/effects';
import type { PayloadAction } from '@reduxjs/toolkit';

import { actions } from 'store/slices';
import type { RootState } from 'store/index';
import { devolucionRequest } from './devolucionesRequest';
import type {
    _Devoluciones,
    _DevolucionesRequest,
    _DevolucionesResponse,
} from 'models/administracion/catalogos/devoluciones';
import type { _SchemaDevoluciones } from 'pages/administracion/catalogos/devoluciones/schemaDevoluciones';
import { devolucionMapper } from './develucionesMapper';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import { apiCall } from 'src/utils/sagaUtils';

const pagination = (state: RootState) =>
    state.administracion.catalogos.devolucionesReducer.response.data.info;

function* getPreferences({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            devolucionRequest.getPreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.devolucionesActions.setOrderColumns(
                    devolucionMapper.fromApiOrderColumns(response.data),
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
        console.log('ERROR ORDERCOLUMNS DEVOLUCIONES ', error);
    }
}

function* getSearchDevolucion({ payload }: PayloadAction<_RequestParamsSearch>) {
    try {
        const response: _ResponseApi<_ResponseApiData<_DevolucionesResponse>> = yield call(
            devolucionRequest.search,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.devolucionesActions.getOrderColumns(
                    response.data.metadata.vista.id,
                ),
            );
            yield put(
                actions.administracion.catalogos.devolucionesActions.setSearchDevolucion(
                    devolucionMapper.fromApi(response.data),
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
        console.log('ERROR EN SEARCH DEVOLUCIONES ', error);
    }
}

function* addDevolucion({ payload }: PayloadAction<_SchemaDevoluciones>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_DevolucionesResponse> | null = yield* apiCall(
        devolucionRequest.add,
        devolucionMapper.toApi(payload),
    );
    if (response?.success) {
        console.log('Hola');
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Devolucion agregado correctamente.',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.devolucionesActions.getSearchDevolucion({
                busqueda: '',
                page: currentPage,
                pageSize: pageSize,
            }),
        );
    }
}

function* updateDevolucion({ payload }: PayloadAction<_UpdateRequestCatalog<_SchemaDevoluciones>>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_DevolucionesResponse> | null = yield* apiCall(
        devolucionRequest.update,
        {
            catalogItemId: payload.catalogItemId,
            ...devolucionMapper.toApi(payload),
        },
    );
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Devolucion actualizado correctamente.',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.devolucionesActions.getSearchDevolucion({
                busqueda: '',
                page: currentPage,
                pageSize: pageSize,
            }),
        );
    }
}

function* deleteDevolucion({ payload }: PayloadAction<number>) {
    try {
        const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
        const response: _ResponseApi<_DevolucionesResponse> = yield call(
            devolucionRequest.delete,
            payload,
        );
        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Devolucion eliminado correctamente.',
                    type: 'success',
                }),
            );
            yield put(
                actions.administracion.catalogos.devolucionesActions.getSearchDevolucion({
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
        console.log('FALLO AL ELIMINAR DEVOLUCIONES ', error);
    }
}

function* setUpdatetOrderColumns({ payload }: PayloadAction<_OrderColumnsRequest[]>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            devolucionRequest.updatePreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.devolucionesActions.getOrderColumns(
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

export function* watchDevolucionSagas() {
    yield takeLatest(
        actions.administracion.catalogos.devolucionesActions.getOrderColumns.type,
        getPreferences,
    );
    yield takeLatest(
        actions.administracion.catalogos.devolucionesActions.getSearchDevolucion.type,
        getSearchDevolucion,
    );
    yield takeLatest(
        actions.administracion.catalogos.devolucionesActions.addDevolucion.type,
        addDevolucion,
    );
    yield takeLatest(
        actions.administracion.catalogos.devolucionesActions.updateDevolucion.type,
        updateDevolucion,
    );
    yield takeLatest(
        actions.administracion.catalogos.devolucionesActions.deleteDevolucion.type,
        deleteDevolucion,
    );
    yield takeLatest(
        actions.administracion.catalogos.devolucionesActions.setUpdatetOrderColumns.type,
        setUpdatetOrderColumns,
    );
}
