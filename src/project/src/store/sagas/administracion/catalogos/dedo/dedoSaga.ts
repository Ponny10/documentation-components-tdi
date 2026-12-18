import { call, put, select, takeLatest } from 'redux-saga/effects';
import type { PayloadAction } from '@reduxjs/toolkit';
import { actions } from 'store/slices';
import type { RootState } from 'store/index';
import type { _Dedo, _DedoResponse } from 'models/administracion/catalogos/dedos';
import { dedoRequest } from './dedoRequest';
import type { _SchemaDedo } from 'pages/administracion/catalogos/dedo/schemaDedo';
import { dedoMapper } from './dedoMapper';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';

const pagination = (state: RootState) =>
    state.administracion.catalogos.dedoReducer.response.data.info;

function* getDedosCombo() {
    try {
        const response: _ResponseApi<_ItemCatalog[]> = yield call(dedoRequest.combo);
        if (response.success) {
            yield put(actions.administracion.catalogos.dedoActions.setDedosCombo(response.data));
        } else {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message:
                        response.errors?.[0]?.message ??
                        'No fue posible cargar el catálogo de dedos.',
                    type: 'error',
                }),
            );
        }
    } catch {
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'No fue posible cargar el catálogo de dedos.',
                type: 'error',
            }),
        );
    }
}

function* getPreferences({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            dedoRequest.getPreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.dedoActions.setOrderColumns(
                    dedoMapper.fromApiOrderColumns(response.data),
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
        console.log('ERROR ORDERCOLUMNS DEDO ', error);
    }
}

function* getSearchDedo({ payload }: PayloadAction<_RequestParamsSearch>) {
    try {
        const response: _ResponseApi<_ResponseApiData<_DedoResponse>> = yield call(
            dedoRequest.search,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.dedoActions.getOrderColumns(
                    response.data.metadata.vista.id,
                ),
            );
            yield put(
                actions.administracion.catalogos.dedoActions.setSearchDedo(
                    dedoMapper.fromApi(response.data),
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
        console.log('ERROR EN SEARCH DEDO ', error);
    }
}

function* addDedo({ payload }: PayloadAction<_SchemaDedo>) {
    try {
        const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
        const response: _ResponseApi<_DedoResponse> = yield call(
            dedoRequest.add,
            dedoMapper.toApi(payload),
        );
        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Dedo agregado correctamente.',
                    type: 'success',
                }),
            );
            yield put(
                actions.administracion.catalogos.dedoActions.getSearchDedo({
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
        console.log('ERROR AL AGREGAR DEDO');
    }
}

function* updateDedo({ payload }: PayloadAction<_UpdateRequestCatalog<_SchemaDedo>>) {
    try {
        const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
        const response: _ResponseApi<_DedoResponse> = yield call(dedoRequest.update, {
            catalogItemId: payload.catalogItemId,
            ...dedoMapper.toApi(payload),
        });
        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Dedo actualizado correctamente.',
                    type: 'success',
                }),
            );
            yield put(
                actions.administracion.catalogos.dedoActions.getSearchDedo({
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
        console.log('FALLO AL ACTUALIZAR DEDO ', error);
    }
}

function* deleteDedo({ payload }: PayloadAction<number>) {
    try {
        const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
        const response: _ResponseApi<_DedoResponse> = yield call(dedoRequest.delete, payload);
        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Dedo eliminado correctamente.',
                    type: 'success',
                }),
            );
            yield put(
                actions.administracion.catalogos.dedoActions.getSearchDedo({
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
        console.log('FALLO AL ELIMINAR DEDO ', error);
    }
}

function* setUpdatetOrderColumns({ payload }: PayloadAction<_OrderColumnsRequest[]>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            dedoRequest.updatePreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.dedoActions.getOrderColumns(payload[0].vistaId),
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
        console.log('ERROR ACTUALIZAR PREFERENCIAS DEDO', error);
    }
}

export function* watchDedoSagas() {
    yield takeLatest(
        actions.administracion.catalogos.dedoActions.getDedosCombo.type,
        getDedosCombo,
    );
    yield takeLatest(
        actions.administracion.catalogos.dedoActions.getOrderColumns.type,
        getPreferences,
    );
    yield takeLatest(
        actions.administracion.catalogos.dedoActions.getSearchDedo.type,
        getSearchDedo,
    );
    yield takeLatest(actions.administracion.catalogos.dedoActions.addDedo.type, addDedo);
    yield takeLatest(actions.administracion.catalogos.dedoActions.updateDedo.type, updateDedo);
    yield takeLatest(actions.administracion.catalogos.dedoActions.deleteDedo.type, deleteDedo);
    yield takeLatest(
        actions.administracion.catalogos.dedoActions.setUpdatetOrderColumns.type,
        setUpdatetOrderColumns,
    );
}
