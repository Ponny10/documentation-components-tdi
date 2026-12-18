import { call, put, select, takeLatest } from 'redux-saga/effects';
import type { PayloadAction } from '@reduxjs/toolkit';

import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import type {
    _ArticulosInsumo,
    _ArticulosInsumoResponse,
} from 'models/administracion/catalogos/articulosInsumo';
import type { _SchemaArticulosInsumo } from 'pages/administracion/catalogos/articulosInsumo/schemaArticulosInsumo';
import type { RootState } from 'store/index';
import { actions } from 'store/slices';
import { articulosInsumoMapper } from './articulosInsumoMapper';
import { articulosInsumoRequest } from './articulosInsumoRequest';

const pagination = (state: RootState) =>
    state.administracion.catalogos.articulosInsumoReducer.response.data.info;

function* getPreferences({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            articulosInsumoRequest.getPreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.articulosInsumoActions.setOrderColumns(
                    articulosInsumoMapper.fromApiOrderColumns(response.data),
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
        console.log('ERROR ORDERCOLUMNS ARTICULOS INSUMO ', error);
    }
}

function* getSearchArticulosInsumo({ payload }: PayloadAction<_RequestParamsSearch>) {
    try {
        const response: _ResponseApi<_ResponseApiData<_ArticulosInsumoResponse>> = yield call(
            articulosInsumoRequest.search,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.articulosInsumoActions.getOrderColumns(
                    response.data.metadata.vista.id,
                ),
            );
            yield put(
                actions.administracion.catalogos.articulosInsumoActions.setSearchArticulosInsumo(
                    articulosInsumoMapper.fromApi(response.data),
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
        console.log('ERROR SEARCH ARTICULOS INSUMO ', error);
    }
}

function* refreshSearch() {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    yield put(
        actions.administracion.catalogos.articulosInsumoActions.getSearchArticulosInsumo({
            busqueda: '',
            page: currentPage,
            pageSize,
        }),
    );
}

function* addArticulosInsumo({ payload }: PayloadAction<_SchemaArticulosInsumo>) {
    try {
        const response: _ResponseApi<_ArticulosInsumo> = yield call(
            articulosInsumoRequest.add,
            payload,
        );
        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Articulo insumo agregado correctamente',
                    type: 'success',
                }),
            );
            yield call(refreshSearch);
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
        console.log('ERROR ADD ARTICULOS INSUMO ', error);
    }
}

function* updateArticulosInsumo({
    payload,
}: PayloadAction<_UpdateRequestCatalog<_SchemaArticulosInsumo>>) {
    try {
        const response: _ResponseApi<_ArticulosInsumo> = yield call(
            articulosInsumoRequest.update,
            payload,
        );
        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Articulo insumo actualizado correctamente',
                    type: 'success',
                }),
            );
            yield call(refreshSearch);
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
        console.log('ERROR UPDATE ARTICULOS INSUMO ', error);
    }
}

function* deleteArticulosInsumo({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_ArticulosInsumo> = yield call(
            articulosInsumoRequest.delete,
            payload,
        );
        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Articulo insumo eliminado correctamente',
                    type: 'success',
                }),
            );
            yield call(refreshSearch);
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
        console.log('ERROR DELETE ARTICULOS INSUMO ', error);
    }
}

function* setUpdatetOrderColumns({ payload }: PayloadAction<_OrderColumnsRequest[]>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            articulosInsumoRequest.updatePreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Preferencias actualizadas correctamente',
                    type: 'success',
                }),
            );
            yield call(refreshSearch);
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
        console.log('ERROR UPDATE PREFERENCES ARTICULOS INSUMO ', error);
    }
}

export function* watchArticulosInsumoSagas() {
    yield takeLatest(
        actions.administracion.catalogos.articulosInsumoActions.getOrderColumns.type,
        getPreferences,
    );
    yield takeLatest(
        actions.administracion.catalogos.articulosInsumoActions.getSearchArticulosInsumo.type,
        getSearchArticulosInsumo,
    );
    yield takeLatest(
        actions.administracion.catalogos.articulosInsumoActions.addArticulosInsumo.type,
        addArticulosInsumo,
    );
    yield takeLatest(
        actions.administracion.catalogos.articulosInsumoActions.updateArticulosInsumo.type,
        updateArticulosInsumo,
    );
    yield takeLatest(
        actions.administracion.catalogos.articulosInsumoActions.deleteArticulosInsumo.type,
        deleteArticulosInsumo,
    );
    yield takeLatest(
        actions.administracion.catalogos.articulosInsumoActions.setUpdatetOrderColumns.type,
        setUpdatetOrderColumns,
    );
}
