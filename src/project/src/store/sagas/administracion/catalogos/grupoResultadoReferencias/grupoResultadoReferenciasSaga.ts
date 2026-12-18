import { call, put, select, takeLatest } from 'redux-saga/effects';
import type { PayloadAction } from '@reduxjs/toolkit';

import { actions } from 'store/slices';
import type { RootState } from 'store/index';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import { grupoResultadoReferenciasRequest } from './grupoResultadoReferenciasRequest';
import { grupoResultadoReferenciasMapper } from './grupoResultadoReferencias';
import type { _GrupoResultadoReferenciaResponse } from 'models/administracion/catalogos/grupoResultadoReferencias';
import type { _SchemaGrupoResultadoReferencias } from 'pages/administracion/catalogos/grupoResultadoReferencia/schemaGrupoResultadoReferencias';
import { apiCall } from 'src/utils/sagaUtils';

const pagination = (state: RootState) =>
    state.administracion.catalogos.grupoResultadoReferanciasReducer.response.data.info;

function* getPreferences({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            grupoResultadoReferenciasRequest.getPreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.grupoResultadoReferenciasActions.setOrderColumns(
                    grupoResultadoReferenciasMapper.fromApiOrderColumns(response.data),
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
        console.log('ERROR ORDERCOLUMNS GRUPO RESULTADO REFERENCIAS ', error);
    }
}

function* getSearchGrupoResultadoReferencias({ payload }: PayloadAction<_RequestParamsSearch>) {
    try {
        const response: _ResponseApi<_ResponseApiData<_GrupoResultadoReferenciaResponse>> =
            yield call(grupoResultadoReferenciasRequest.search, payload);
        if (response.success) {
            yield put(
                actions.administracion.catalogos.grupoResultadoReferenciasActions.getOrderColumns(
                    response.data.metadata.vista.id,
                ),
            );
            yield put(
                actions.administracion.catalogos.grupoResultadoReferenciasActions.setSearchGrupoResultadoReferencias(
                    grupoResultadoReferenciasMapper.fromApi(response.data),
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
        console.log('ERROR EN SEARCH GRUPO RESULTADO REFERENCIAS ', error);
    }
}

function* addGrupoResultadoReferencias({
    payload,
}: PayloadAction<_SchemaGrupoResultadoReferencias>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_GrupoResultadoReferenciaResponse> | null = yield* apiCall(
        grupoResultadoReferenciasRequest.add,
        grupoResultadoReferenciasMapper.toApi(payload),
    );
    if (response) {
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Grupo resultado referencias agregado correctamente.',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.grupoResultadoReferenciasActions.getSearchGrupoResultadoReferencias(
                {
                    busqueda: '',
                    page: currentPage,
                    pageSize: pageSize,
                },
            ),
        );
    }
}

function* updateGrupoResultadoReferencias({
    payload,
}: PayloadAction<_UpdateRequestCatalog<_SchemaGrupoResultadoReferencias>>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_GrupoResultadoReferenciaResponse> | null = yield* apiCall(
        grupoResultadoReferenciasRequest.update,
        {
            catalogItemId: payload.catalogItemId,
            ...grupoResultadoReferenciasMapper.toApi(payload),
        },
    );
    if (response) {
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Grupo resultado referencias actualizado correctamente.',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.grupoResultadoReferenciasActions.getSearchGrupoResultadoReferencias(
                {
                    busqueda: '',
                    page: currentPage,
                    pageSize: pageSize,
                },
            ),
        );
    }
}

function* deleteGrupoResultadoReferencias({ payload }: PayloadAction<number>) {
    try {
        const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
        const response: _ResponseApi<_GrupoResultadoReferenciaResponse> = yield call(
            grupoResultadoReferenciasRequest.delete,
            payload,
        );
        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Grupo resultado referencias eliminado correctamente.',
                    type: 'success',
                }),
            );
            yield put(
                actions.administracion.catalogos.delegacionActions.getSearchDelegacion({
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
        console.log('FALLO AL ELIMINAR GRUPO RESULTADO REFERENCIAS ', error);
    }
}

function* setUpdatetOrderColumns({ payload }: PayloadAction<_OrderColumnsRequest[]>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            grupoResultadoReferenciasRequest.updatePreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.grupoResultadoReferenciasActions.getOrderColumns(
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

export function* watchGrupoResultadoReferenciasSagas() {
    yield takeLatest(
        actions.administracion.catalogos.grupoResultadoReferenciasActions.getOrderColumns.type,
        getPreferences,
    );
    yield takeLatest(
        actions.administracion.catalogos.grupoResultadoReferenciasActions
            .getSearchGrupoResultadoReferencias.type,
        getSearchGrupoResultadoReferencias,
    );
    yield takeLatest(
        actions.administracion.catalogos.grupoResultadoReferenciasActions
            .addGrupoResultadoReferencias.type,
        addGrupoResultadoReferencias,
    );
    yield takeLatest(
        actions.administracion.catalogos.grupoResultadoReferenciasActions
            .updateGrupoResultadoReferencias.type,
        updateGrupoResultadoReferencias,
    );
    yield takeLatest(
        actions.administracion.catalogos.grupoResultadoReferenciasActions
            .deleteGrupoResultadoReferencias.type,
        deleteGrupoResultadoReferencias,
    );
    yield takeLatest(
        actions.administracion.catalogos.grupoResultadoReferenciasActions.setUpdatetOrderColumns
            .type,
        setUpdatetOrderColumns,
    );
}
