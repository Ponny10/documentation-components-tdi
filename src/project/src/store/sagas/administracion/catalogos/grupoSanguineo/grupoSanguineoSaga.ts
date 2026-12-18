import { call, put, select, takeLatest } from 'redux-saga/effects';
import type { PayloadAction } from '@reduxjs/toolkit';

import { actions } from 'store/slices';
import type { RootState } from 'store/index';
import type { _GrupoSanguineoResponse } from 'models/administracion/catalogos/grupoSanguineo';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import { grupoSanguineoRequest } from './grupoSanguineoRequest';
import { grupoSanguineoMapper } from './grupoSanguineoMapper';
import type { _SchemaGrupoSanguineo } from 'pages/administracion/catalogos/grupoSanguineo/schemaGrupoSanguineo';
import { apiCall } from 'src/utils/sagaUtils';

const pagination = (state: RootState) =>
    state.administracion.catalogos.grupoSanguineoReducer.response.data.info;

function* getPreferences({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            grupoSanguineoRequest.getPreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.grupoSanguineoActions.setOrderColumns(
                    grupoSanguineoMapper.fromApiOrderColumns(response.data),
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
        console.log('ERROR ORDERCOLUMNS GRUPO SANGUÍNEO', error);
    }
}

function* getSearchGrupoSanguineo({ payload }: PayloadAction<_RequestParamsSearch>) {
    try {
        const response: _ResponseApi<_ResponseApiData<_GrupoSanguineoResponse>> = yield call(
            grupoSanguineoRequest.search,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.grupoSanguineoActions.getOrderColumns(
                    response.data.metadata.vista.id,
                ),
            );
            yield put(
                actions.administracion.catalogos.grupoSanguineoActions.setSearchGrupoSanguineo(
                    grupoSanguineoMapper.fromApi(response.data),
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
        console.log('ERROR EN SEARCH GRUPO SANGUÍNEO ', error);
    }
}

function* addGrupoSanguineo({ payload }: PayloadAction<_SchemaGrupoSanguineo>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_GrupoSanguineoResponse> | null = yield* apiCall(
        grupoSanguineoRequest.add,
        grupoSanguineoMapper.toApi(payload),
    );
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Grupo Sanguíneo agregado correctamente.',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.grupoSanguineoActions.getSearchGrupoSanguineo({
                busqueda: '',
                page: currentPage,
                pageSize: pageSize,
            }),
        );
    }
}

function* updateGrupoSanguineo({
    payload,
}: PayloadAction<_UpdateRequestCatalog<_SchemaGrupoSanguineo>>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_GrupoSanguineoResponse> | null = yield* apiCall(
        grupoSanguineoRequest.update,
        {
            catalogItemId: payload.catalogItemId,
            ...grupoSanguineoMapper.toApi(payload),
        },
    );
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Grupo Sanguíneo actualizado correctamente.',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.grupoSanguineoActions.getSearchGrupoSanguineo({
                busqueda: '',
                page: currentPage,
                pageSize: pageSize,
            }),
        );
    }
}

function* deleteGrupoSanguineo({ payload }: PayloadAction<number>) {
    try {
        const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
        const response: _ResponseApi<_GrupoSanguineoResponse> = yield call(
            grupoSanguineoRequest.delete,
            payload,
        );
        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Grupo Sanguíneo eliminado correctamente.',
                    type: 'success',
                }),
            );
            yield put(
                actions.administracion.catalogos.grupoSanguineoActions.getSearchGrupoSanguineo({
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
        console.log('FALLO AL ELIMINAR GRUPO SANGUÍNEO ', error);
    }
}

function* setUpdatetOrderColumns({ payload }: PayloadAction<_OrderColumnsRequest[]>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            grupoSanguineoRequest.updatePreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.grupoSanguineoActions.getOrderColumns(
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
        console.log('ERROR ACTUALIZAR PREFERENCIAS GRUPO SANGUÍNEO', error);
    }
}

export function* watchGrupoSanguineoSagas() {
    yield takeLatest(
        actions.administracion.catalogos.grupoSanguineoActions.getOrderColumns.type,
        getPreferences,
    );
    yield takeLatest(
        actions.administracion.catalogos.grupoSanguineoActions.getSearchGrupoSanguineo.type,
        getSearchGrupoSanguineo,
    );
    yield takeLatest(
        actions.administracion.catalogos.grupoSanguineoActions.addGrupoSanguineo.type,
        addGrupoSanguineo,
    );
    yield takeLatest(
        actions.administracion.catalogos.grupoSanguineoActions.updateGrupoSanguineo.type,
        updateGrupoSanguineo,
    );
    yield takeLatest(
        actions.administracion.catalogos.grupoSanguineoActions.deleteGrupoSanguineo.type,
        deleteGrupoSanguineo,
    );
    yield takeLatest(
        actions.administracion.catalogos.grupoSanguineoActions.setUpdatetOrderColumns.type,
        setUpdatetOrderColumns,
    );
}
