import { call, put, select, takeLatest } from 'redux-saga/effects';
import type { PayloadAction } from '@reduxjs/toolkit';

import { actions } from 'store/slices';
import type { RootState } from 'store/index';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import { estadosCivilRequest } from './estadosCivilRequest';
import { estadoCivilMapper } from './estadoCivilMapper';
import type { _EstadoCivilResponse } from 'models/administracion/catalogos/estadosCivil';
import type { _SchemaEstadoCivil } from 'pages/administracion/catalogos/estadosCivil/schemaEstadoCivil';
import { apiCall } from 'src/utils/sagaUtils';

const pagination = (state: RootState) =>
    state.administracion.catalogos.estadosCivilReducer.response.data.info;

function* getPreferences({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            estadosCivilRequest.getPreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.estadosCivilActions.setOrderColumns(
                    estadoCivilMapper.fromApiOrderColumns(response.data),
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
        console.log('ERROR ORDERCOLUMNS EstadoCivil ', error);
    }
}

function* getSearchEstadoCivil({ payload }: PayloadAction<_RequestParamsSearch>) {
    try {
        const response: _ResponseApi<_ResponseApiData<_EstadoCivilResponse>> = yield call(
            estadosCivilRequest.search,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.estadosCivilActions.getOrderColumns(
                    response.data.metadata.vista.id,
                ),
            );
            yield put(
                actions.administracion.catalogos.estadosCivilActions.setSearchEstadoCivil(
                    estadoCivilMapper.fromApi(response.data),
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
        console.log('ERROR EN SEARCH ESTADO CIVIL ', error);
    }
}

function* addEstadoCivil({ payload }: PayloadAction<_SchemaEstadoCivil>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_EstadoCivilResponse> | null = yield* apiCall(
        estadosCivilRequest.add,
        estadoCivilMapper.toApi(payload),
    );
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Estado Civil agregado correctamente.',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.estadosCivilActions.getSearchEstadoCivil({
                busqueda: '',
                page: currentPage,
                pageSize: pageSize,
            }),
        );
    }
}

function* updateEstadoCivil({ payload }: PayloadAction<_UpdateRequestCatalog<_SchemaEstadoCivil>>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_EstadoCivilResponse> | null = yield* apiCall(
        estadosCivilRequest.update,
        {
            catalogItemId: payload.catalogItemId,
            ...estadoCivilMapper.toApi(payload),
        },
    );
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Estado Civil actualizado correctamente.',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.estadosCivilActions.getSearchEstadoCivil({
                busqueda: '',
                page: currentPage,
                pageSize: pageSize,
            }),
        );
    }
}

function* deleteEstadoCivil({ payload }: PayloadAction<number>) {
    try {
        const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
        const response: _ResponseApi<_EstadoCivilResponse> = yield call(
            estadosCivilRequest.delete,
            payload,
        );
        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Estado Civil eliminado correctamente.',
                    type: 'success',
                }),
            );
            yield put(
                actions.administracion.catalogos.estadosCivilActions.getSearchEstadoCivil({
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
        console.log('FALLO AL ELIMINAR ESTADO CIVIL ', error);
    }
}

function* setUpdatetOrderColumns({ payload }: PayloadAction<_OrderColumnsRequest[]>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            estadosCivilRequest.updatePreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.estadosCivilActions.getOrderColumns(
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
        console.log('ERROR ACTUALIZAR PREFERENCIAS ESTADO CIVIL', error);
    }
}

export function* watchEstadoCivilSagas() {
    yield takeLatest(
        actions.administracion.catalogos.estadosCivilActions.getOrderColumns.type,
        getPreferences,
    );
    yield takeLatest(
        actions.administracion.catalogos.estadosCivilActions.getSearchEstadoCivil.type,
        getSearchEstadoCivil,
    );
    yield takeLatest(
        actions.administracion.catalogos.estadosCivilActions.addEstadoCivil.type,
        addEstadoCivil,
    );
    yield takeLatest(
        actions.administracion.catalogos.estadosCivilActions.updateEstadoCivil.type,
        updateEstadoCivil,
    );
    yield takeLatest(
        actions.administracion.catalogos.estadosCivilActions.deleteEstadoCivil.type,
        deleteEstadoCivil,
    );
    yield takeLatest(
        actions.administracion.catalogos.estadosCivilActions.setUpdatetOrderColumns.type,
        setUpdatetOrderColumns,
    );
}
