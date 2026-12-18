import { call, put, select, takeLatest } from 'redux-saga/effects';
import type { PayloadAction } from '@reduxjs/toolkit';

import { actions } from 'store/slices';
import type { RootState } from 'store/index';
import { tipoExtraccionRequest } from './tipoExtraccionRequest';
import type {
    _TipoExtraccion,
    _TipoExtraccionResponse,
} from 'models/administracion/catalogos/tipoExtraccion';
import type { _SchemaTipoExtraccion } from 'pages/administracion/catalogos/tipoExtraccion/schemaTipoExtraccion';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import { tipoExtraccionMapper } from './tipoExtraccionMapper';
import { apiCall } from 'src/utils/sagaUtils';

const pagination = (state: RootState) =>
    state.administracion.catalogos.tipoExtraccionReducer.response.data.info;

function* getPreferences({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            tipoExtraccionRequest.getPreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.tipoExtraccionActions.setOrderColumns(
                    tipoExtraccionMapper.fromApiOrderColumns(response.data),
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
        console.log('ERROR ORDERCOLUMNS TIPO EXTRACCION ', error);
    }
}

function* getSearchTipoExtraccion({ payload }: PayloadAction<_RequestParamsSearch>) {
    try {
        const response: _ResponseApi<_ResponseApiData<_TipoExtraccionResponse>> = yield call(
            tipoExtraccionRequest.search,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.tipoExtraccionActions.getOrderColumns(
                    response.data.metadata.vista.id,
                ),
            );
            yield put(
                actions.administracion.catalogos.tipoExtraccionActions.setSearchTipoExtraccion(
                    tipoExtraccionMapper.fromApi(response.data),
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
        console.log('ERROR EN SEARCH TIPO EXTRACCIÓN ', error);
    }
}

function* addTipoExtraccion({ payload }: PayloadAction<_SchemaTipoExtraccion>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_TipoExtraccionResponse> | null = yield* apiCall(
        tipoExtraccionRequest.add,
        payload,
    );
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Tipo extracción agregado correctamente.',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.tipoExtraccionActions.getSearchTipoExtraccion({
                busqueda: '',
                page: currentPage,
                pageSize: pageSize,
            }),
        );
    }
}

function* updateTipoExtraccion({
    payload,
}: PayloadAction<_UpdateRequestCatalog<_SchemaTipoExtraccion>>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_TipoExtraccionResponse> | null = yield* apiCall(
        tipoExtraccionRequest.update,
        payload,
    );
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Tipo extracción actualizado correctamente.',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.tipoExtraccionActions.getSearchTipoExtraccion({
                busqueda: '',
                page: currentPage,
                pageSize: pageSize,
            }),
        );
    }
}

function* deleteTipoExtraccion({ payload }: PayloadAction<number>) {
    try {
        const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
        const response: _ResponseApi<_TipoExtraccionResponse> = yield call(
            tipoExtraccionRequest.delete,
            payload,
        );
        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Tipo extracción eliminado correctamente.',
                    type: 'success',
                }),
            );
            yield put(
                actions.administracion.catalogos.tipoExtraccionActions.getSearchTipoExtraccion({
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
        console.log('FALLO AL ELIMINAR TIPO EXTRACCIÓN ', error);
    }
}

function* setUpdatetOrderColumns({ payload }: PayloadAction<_OrderColumnsRequest[]>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            tipoExtraccionRequest.updatePreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.tipoExtraccionActions.getOrderColumns(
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

export function* watchTipoExtraccionSagas() {
    yield takeLatest(
        actions.administracion.catalogos.tipoExtraccionActions.getOrderColumns.type,
        getPreferences,
    );
    yield takeLatest(
        actions.administracion.catalogos.tipoExtraccionActions.setUpdatetOrderColumns.type,
        setUpdatetOrderColumns,
    );
    yield takeLatest(
        actions.administracion.catalogos.tipoExtraccionActions.getSearchTipoExtraccion.type,
        getSearchTipoExtraccion,
    );
    yield takeLatest(
        actions.administracion.catalogos.tipoExtraccionActions.addTipoExtraccion.type,
        addTipoExtraccion,
    );
    yield takeLatest(
        actions.administracion.catalogos.tipoExtraccionActions.updateTipoExtraccion.type,
        updateTipoExtraccion,
    );
    yield takeLatest(
        actions.administracion.catalogos.tipoExtraccionActions.deleteTipoExtraccion.type,
        deleteTipoExtraccion,
    );
}
