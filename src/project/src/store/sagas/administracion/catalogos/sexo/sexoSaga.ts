import { call, put, select, takeLatest } from 'redux-saga/effects';
import type { PayloadAction } from '@reduxjs/toolkit';

import { actions } from 'store/slices';
import { sexoRequest } from './sexoRequest';
import { sexoMapper } from './sexoMapper';
import type { _SchemaSexo } from 'pages/administracion/catalogos/sexo/schemaSexo';
import type { _Sexo } from 'models/administracion/catalogos/sexo';
import type {
    _OrderColumnsResponse,
    _OrderColumnsRequest,
} from 'models/administracion/catalogos/baseCatalog';
import type { RootState } from 'store/index';
import type { _SexoResponse } from 'models/administracion/catalogos/sexo';
import { apiCall } from 'src/utils/sagaUtils';

const pagination = (state: RootState) =>
    state.administracion.catalogos.sexoReducer.response.data.info;

function* getPreferences({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            sexoRequest.getPreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.sexoActions.setOrderColumns(
                    sexoMapper.fromApiOrderColumns(response.data),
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
        console.log('ERROR ORDERCOLUMNS SEXO ', error);
    }
}

function* getSearchSexo({ payload }: PayloadAction<_RequestParamsSearch>) {
    try {
        const response: _ResponseApi<_ResponseApiData<_SexoResponse>> = yield call(
            sexoRequest.search,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.sexoActions.getOrderColumns(
                    response.data.metadata.vista.id,
                ),
            );
            yield put(
                actions.administracion.catalogos.sexoActions.setSearchSexo(
                    sexoMapper.fromApi(response.data),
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
        console.log('ERROR EN SEARCH SEXO ', error);
    }
}

function* addSexo({ payload }: PayloadAction<_SchemaSexo>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_SexoResponse> | null = yield* apiCall(
        sexoRequest.add,
        sexoMapper.toApi(payload),
    );
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Sexo agregado correctamente.',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.sexoActions.getSearchSexo({
                busqueda: '',
                page: currentPage,
                pageSize: pageSize,
            }),
        );
    }
}

function* updateSexo({ payload }: PayloadAction<_UpdateRequestCatalog<_SchemaSexo>>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_SexoResponse> | null = yield* apiCall(sexoRequest.update, {
        catalogItemId: payload.catalogItemId,
        ...sexoMapper.toApi(payload),
    });
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Sexo actualizado correctamente.',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.sexoActions.getSearchSexo({
                busqueda: '',
                page: currentPage,
                pageSize: pageSize,
            }),
        );
    }
}

function* deleteSexo({ payload }: PayloadAction<number>) {
    try {
        const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
        const response: _ResponseApi<_SexoResponse> = yield call(sexoRequest.delete, payload);
        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Sexo eliminado correctamente.',
                    type: 'success',
                }),
            );
            yield put(
                actions.administracion.catalogos.sexoActions.getSearchSexo({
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
        console.log('FALLO AL ELIMINAR SEXO ', error);
    }
}

function* setUpdatetOrderColumns({ payload }: PayloadAction<_OrderColumnsRequest[]>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            sexoRequest.updatePreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.sexoActions.getOrderColumns(payload[0].vistaId),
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
        console.log('ERROR ACTUALIZAR PREFERENCIAS SEXO', error);
    }
}

function* getSexoList() {
    try {
        const response: _ResponseApi<_ItemCatalog[]> = yield call(sexoRequest.combo);

        if (response.success) {
            yield put(actions.administracion.catalogos.sexoActions.setSexoList(response.data));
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
        console.log('ERROR OBTENER COMBO SEXO', error);
    }
}

export function* watchSexoSagas() {
    yield takeLatest(
        actions.administracion.catalogos.sexoActions.getOrderColumns.type,
        getPreferences,
    );
    yield takeLatest(
        actions.administracion.catalogos.sexoActions.getSearchSexo.type,
        getSearchSexo,
    );
    yield takeLatest(actions.administracion.catalogos.sexoActions.addSexo.type, addSexo);
    yield takeLatest(actions.administracion.catalogos.sexoActions.updateSexo.type, updateSexo);
    yield takeLatest(actions.administracion.catalogos.sexoActions.deleteSexo.type, deleteSexo);
    yield takeLatest(
        actions.administracion.catalogos.sexoActions.setUpdatetOrderColumns.type,
        setUpdatetOrderColumns,
    );
    yield takeLatest(actions.administracion.catalogos.sexoActions.getSexoList.type, getSexoList);
}
