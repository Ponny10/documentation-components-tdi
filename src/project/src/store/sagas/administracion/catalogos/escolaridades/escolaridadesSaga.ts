import { call, put, select, takeLatest } from 'redux-saga/effects';
import type { PayloadAction } from '@reduxjs/toolkit';

import { actions } from 'store/slices';
import type { RootState } from 'store/index';
import type {
    _Escolaridad,
    _EscolaridadResponse,
} from 'models/administracion/catalogos/escolaridades';
import type { _SchemaEscolaridades } from 'pages/administracion/catalogos/escolaridades/schemaEscolaridades';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import { escolaridadesRequest } from './escolaridadesRequest';
import { escolaridadMapper } from './escolaridadesMapper';
import { apiCall } from 'src/utils/sagaUtils';

const pagination = (state: RootState) =>
    state.administracion.catalogos.escolaridadReducer.response.data.info;

function* getPreferences({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            escolaridadesRequest.getPreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.escolaridadActions.setOrderColumns(
                    escolaridadMapper.fromApiOrderColumns(response.data),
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
        console.log('ERROR ORDERCOLUMNS ESCOLARIDAD ', error);
    }
}

function* getSearchEscolaridad({ payload }: PayloadAction<_RequestParamsSearch>) {
    try {
        const response: _ResponseApi<_ResponseApiData<_EscolaridadResponse>> = yield call(
            escolaridadesRequest.search,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.escolaridadActions.getOrderColumns(
                    response.data.metadata.vista.id,
                ),
            );
            yield put(
                actions.administracion.catalogos.escolaridadActions.setSearchEscolaridad(
                    escolaridadMapper.fromApi(response.data),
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
        console.log('ERROR EN SEARCH ESCOLARIDAD ', error);
    }
}

function* addEscolaridad({ payload }: PayloadAction<_SchemaEscolaridades>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_EscolaridadResponse> | null = yield* apiCall(
        escolaridadesRequest.add,
        escolaridadMapper.toApi(payload),
    );
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Escolaridad agregado correctamente.',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.escolaridadActions.getSearchEscolaridad({
                busqueda: '',
                page: currentPage,
                pageSize: pageSize,
            }),
        );
    }
}

function* updateEscolaridad({
    payload,
}: PayloadAction<_UpdateRequestCatalog<_SchemaEscolaridades>>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_EscolaridadResponse> | null = yield* apiCall(
        escolaridadesRequest.update,
        {
            catalogItemId: payload.catalogItemId,
            ...escolaridadMapper.toApi(payload),
        },
    );
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Escolaridad actualizado correctamente.',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.escolaridadActions.getSearchEscolaridad({
                busqueda: '',
                page: currentPage,
                pageSize: pageSize,
            }),
        );
    }
}

function* deleteEscolaridad({ payload }: PayloadAction<number>) {
    try {
        const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
        const response: _ResponseApi<_EscolaridadResponse> = yield call(
            escolaridadesRequest.delete,
            payload,
        );
        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Escolaridad eliminado correctamente.',
                    type: 'success',
                }),
            );
            yield put(
                actions.administracion.catalogos.escolaridadActions.getSearchEscolaridad({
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
        console.log('FALLO AL ELIMINAR ESCOLARIDAD ', error);
    }
}

function* setUpdatetOrderColumns({ payload }: PayloadAction<_OrderColumnsRequest[]>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            escolaridadesRequest.updatePreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.escolaridadActions.getOrderColumns(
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
        console.log('ERROR ACTUALIZAR PREFERENCIAS ESCOLARIDAD', error);
    }
}

export function* watchEscolaridadesSagas() {
    yield takeLatest(
        actions.administracion.catalogos.escolaridadActions.getOrderColumns.type,
        getPreferences,
    );
    yield takeLatest(
        actions.administracion.catalogos.escolaridadActions.getSearchEscolaridad.type,
        getSearchEscolaridad,
    );
    yield takeLatest(
        actions.administracion.catalogos.escolaridadActions.addEscolaridad.type,
        addEscolaridad,
    );
    yield takeLatest(
        actions.administracion.catalogos.escolaridadActions.updateEscolaridad.type,
        updateEscolaridad,
    );
    yield takeLatest(
        actions.administracion.catalogos.escolaridadActions.deleteEscolaridad.type,
        deleteEscolaridad,
    );
    yield takeLatest(
        actions.administracion.catalogos.escolaridadActions.setUpdatetOrderColumns.type,
        setUpdatetOrderColumns,
    );
}
