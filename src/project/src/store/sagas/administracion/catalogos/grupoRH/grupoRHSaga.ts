import { call, put, select, takeLatest } from 'redux-saga/effects';
import type { PayloadAction } from '@reduxjs/toolkit';

import { actions } from 'store/slices';
import type { RootState } from 'store/index';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import { grupoRHRequest } from './grupoRHRequest';
import { grupoRHMapper } from './grupoRHMapper';
import type { _GrupoRHResponse } from 'models/administracion/catalogos/grupoRH';
import type { _SchemaGrupoRH } from 'pages/administracion/catalogos/grupoRH/schemaGrupoRH';
import { apiCall } from 'src/utils/sagaUtils';

const pagination = (state: RootState) =>
    state.administracion.catalogos.grupoRHReducer.response.data.info;

function* getPreferences({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            grupoRHRequest.getPreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.grupoRHActions.setOrderColumns(
                    grupoRHMapper.fromApiOrderColumns(response.data),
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
        console.log('ERROR ORDERCOLUMNS GRUPO RH ', error);
    }
}

function* getSearchGrupoRH({ payload }: PayloadAction<_RequestParamsSearch>) {
    try {
        const response: _ResponseApi<_ResponseApiData<_GrupoRHResponse>> = yield call(
            grupoRHRequest.search,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.grupoRHActions.getOrderColumns(
                    response.data.metadata.vista.id,
                ),
            );
            yield put(
                actions.administracion.catalogos.grupoRHActions.setSearchGrupoRH(
                    grupoRHMapper.fromApi(response.data),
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
        console.log('ERROR EN SEARCH GRUPO RH ', error);
    }
}

function* addGrupoRH({ payload }: PayloadAction<_SchemaGrupoRH>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_GrupoRHResponse> | null = yield* apiCall(
        grupoRHRequest.add,
        grupoRHMapper.toApi(payload),
    );
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Grupo RH agregado correctamente.',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.grupoRHActions.getSearchGrupoRH({
                busqueda: '',
                page: currentPage,
                pageSize: pageSize,
            }),
        );
    }
}

function* updateGrupoRH({ payload }: PayloadAction<_UpdateRequestCatalog<_SchemaGrupoRH>>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_GrupoRHResponse> | null = yield* apiCall(grupoRHRequest.update, {
        catalogItemId: payload.catalogItemId,
        ...grupoRHMapper.toApi(payload),
    });
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Grupo RH actualizado correctamente.',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.grupoRHActions.getSearchGrupoRH({
                busqueda: '',
                page: currentPage,
                pageSize: pageSize,
            }),
        );
    }
}

function* deleteGrupoRH({ payload }: PayloadAction<number>) {
    try {
        const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
        const response: _ResponseApi<_GrupoRHResponse> = yield call(grupoRHRequest.delete, payload);
        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Grupo RH eliminado correctamente.',
                    type: 'success',
                }),
            );
            yield put(
                actions.administracion.catalogos.grupoRHActions.getSearchGrupoRH({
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
        console.log('FALLO AL ELIMINAR GRUPO RH ', error);
    }
}

function* setUpdatetOrderColumns({ payload }: PayloadAction<_OrderColumnsRequest[]>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            grupoRHRequest.updatePreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.grupoRHActions.getOrderColumns(payload[0].vistaId),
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
        console.log('ERROR ACTUALIZAR PREFERENCIAS GRUPO RH', error);
    }
}

export function* watchGrupoRHSagas() {
    yield takeLatest(
        actions.administracion.catalogos.grupoRHActions.getOrderColumns.type,
        getPreferences,
    );
    yield takeLatest(
        actions.administracion.catalogos.grupoRHActions.getSearchGrupoRH.type,
        getSearchGrupoRH,
    );
    yield takeLatest(actions.administracion.catalogos.grupoRHActions.addGrupoRH.type, addGrupoRH);
    yield takeLatest(
        actions.administracion.catalogos.grupoRHActions.updateGrupoRH.type,
        updateGrupoRH,
    );
    yield takeLatest(
        actions.administracion.catalogos.grupoRHActions.deleteGrupoRH.type,
        deleteGrupoRH,
    );
    yield takeLatest(
        actions.administracion.catalogos.grupoRHActions.setUpdatetOrderColumns.type,
        setUpdatetOrderColumns,
    );
}
