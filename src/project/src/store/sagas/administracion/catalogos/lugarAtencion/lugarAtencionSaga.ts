import { call, put, select, takeLatest } from 'redux-saga/effects';
import type { PayloadAction } from '@reduxjs/toolkit';

import { actions } from 'store/slices';
import type { RootState } from 'store/index';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import { lugaresAtencionRequest } from './lugarAtencionRequest';
import type {
    _LugarAtencion,
    _LugarAtencionResponse,
} from 'models/administracion/catalogos/lugarAtencion';
import type { _SchemaLugarAtencion } from 'pages/administracion/catalogos/lugarAtencion/schemaLugarAtencion';
import { lugarAtencionMapper } from './lugarAtencionMapper';
import { apiCall } from 'src/utils/sagaUtils';

const pagination = (state: RootState) =>
    state.administracion.catalogos.lugarAtencionReducer.response.data.info;

function* getPreferences({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            lugaresAtencionRequest.getPreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.lugarAtencionActions.setOrderColumns(
                    lugarAtencionMapper.fromApiOrderColumns(response.data),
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
        console.log('ERROR ORDERCOLUMNS LUGAR DE ATENCIÓN ', error);
    }
}

function* getSearchLugarAtencion({ payload }: PayloadAction<_RequestParamsSearch>) {
    try {
        const response: _ResponseApi<_ResponseApiData<_LugarAtencionResponse>> = yield call(
            lugaresAtencionRequest.search,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.lugarAtencionActions.getOrderColumns(
                    response.data.metadata.vista.id,
                ),
            );
            yield put(
                actions.administracion.catalogos.lugarAtencionActions.setSearchLugarAtencion(
                    lugarAtencionMapper.fromApi(response.data),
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
        console.log('ERROR EN SEARCH LUGAR DE ATENCIÓN ', error);
    }
}

function* addLugarAtencion({ payload }: PayloadAction<_SchemaLugarAtencion>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_LugarAtencionResponse> | null = yield* apiCall(
        lugaresAtencionRequest.add,
        lugarAtencionMapper.toApi(payload),
    );
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Lugar de atención agregado correctamente.',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.lugarAtencionActions.getSearchLugarAtencion({
                busqueda: '',
                page: currentPage,
                pageSize: pageSize,
            }),
        );
    }
}

function* updateLugarAtencion({
    payload,
}: PayloadAction<_UpdateRequestCatalog<_SchemaLugarAtencion>>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_LugarAtencionResponse> | null = yield* apiCall(
        lugaresAtencionRequest.update,
        {
            catalogItemId: payload.catalogItemId,
            ...lugarAtencionMapper.toApi(payload),
        },
    );
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Lugar de atención actualizado correctamente.',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.lugarAtencionActions.getSearchLugarAtencion({
                busqueda: '',
                page: currentPage,
                pageSize: pageSize,
            }),
        );
    }
}

function* deleteLugarAtencion({ payload }: PayloadAction<number>) {
    try {
        const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
        const response: _ResponseApi<_LugarAtencionResponse> = yield call(
            lugaresAtencionRequest.delete,
            payload,
        );
        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Lugar de atención eliminado correctamente.',
                    type: 'success',
                }),
            );
            yield put(
                actions.administracion.catalogos.lugarAtencionActions.getSearchLugarAtencion({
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
        console.log('FALLO AL ELIMINAR LUGAR DE ATENCIÓN ', error);
    }
}

function* setUpdatetOrderColumns({ payload }: PayloadAction<_OrderColumnsRequest[]>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            lugaresAtencionRequest.updatePreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.lugarAtencionActions.getOrderColumns(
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
        console.log('ERROR ACTUALIZAR PREFERENCIAS LUGAR DE ATENCIÓN', error);
    }
}

export function* watchLugarAtencionSagas() {
    yield takeLatest(
        actions.administracion.catalogos.lugarAtencionActions.getOrderColumns.type,
        getPreferences,
    );
    yield takeLatest(
        actions.administracion.catalogos.lugarAtencionActions.getSearchLugarAtencion.type,
        getSearchLugarAtencion,
    );
    yield takeLatest(
        actions.administracion.catalogos.lugarAtencionActions.addLugarAtencion.type,
        addLugarAtencion,
    );
    yield takeLatest(
        actions.administracion.catalogos.lugarAtencionActions.updateLugarAtencion.type,
        updateLugarAtencion,
    );
    yield takeLatest(
        actions.administracion.catalogos.lugarAtencionActions.deleteLugarAtencion.type,
        deleteLugarAtencion,
    );
    yield takeLatest(
        actions.administracion.catalogos.lugarAtencionActions.setUpdatetOrderColumns.type,
        setUpdatetOrderColumns,
    );
}
