import { call, put, select, takeLatest } from 'redux-saga/effects';
import type { PayloadAction } from '@reduxjs/toolkit';

import { actions } from 'store/slices';
import type { RootState } from 'store/index';
import { unidadMedidaRequest } from './unidadMedidaRequest';
import type {
    _UnidadMedida,
    _UnidadMedidaResponse,
} from 'models/administracion/catalogos/unidadMedida';
import type { _SchemaUnidadMedida } from 'pages/administracion/catalogos/unidadMedida/schemaUnidadMedida';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import { unidadMedidaMapper } from './unidadMedidaMapper';
import { apiCall } from 'src/utils/sagaUtils';

const pagination = (state: RootState) =>
    state.administracion.catalogos.unidadMedidaReducer.response.data.info;

function* getPreferences({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            unidadMedidaRequest.getPreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.unidadMedidaActions.setOrderColumns(
                    unidadMedidaMapper.fromApiOrderColumns(response.data),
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
        console.log('ERROR ORDERCOLUMNS UNIDAD MEDIDA ', error);
    }
}

function* getSearchUnidadesMedidia({ payload }: PayloadAction<_RequestParamsSearch>) {
    try {
        const response: _ResponseApi<_ResponseApiData<_UnidadMedidaResponse>> = yield call(
            unidadMedidaRequest.search,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.unidadMedidaActions.getOrderColumns(
                    response.data.metadata.vista.id,
                ),
            );
            yield put(
                actions.administracion.catalogos.unidadMedidaActions.setSearchUnidadMedida(
                    unidadMedidaMapper.fromApi(response.data),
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
        console.log('ERROR EN SEARCH UNIDAD MEDIDA ', error);
    }
}

function* addUnidadesMedidia({ payload }: PayloadAction<_SchemaUnidadMedida>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_UnidadMedidaResponse> | null = yield* apiCall(
        unidadMedidaRequest.add,
        unidadMedidaMapper.toApi(payload),
    );
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Unidad medida agregado correctamente.',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.unidadMedidaActions.getSearchUnidadMedida({
                busqueda: '',
                page: currentPage,
                pageSize: pageSize,
            }),
        );
    }
}

function* updateUnidadesMedidia({
    payload,
}: PayloadAction<_UpdateRequestCatalog<_SchemaUnidadMedida>>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_UnidadMedidaResponse> | null = yield* apiCall(
        unidadMedidaRequest.update,
        {
            catalogItemId: payload.catalogItemId,
            ...unidadMedidaMapper.toApi(payload),
        },
    );
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Unidad medida actualizado correctamente.',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.unidadMedidaActions.getSearchUnidadMedida({
                busqueda: '',
                page: currentPage,
                pageSize: pageSize,
            }),
        );
    }
}

function* deleteUnidadesMedidia({ payload }: PayloadAction<number>) {
    try {
        const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
        const response: _ResponseApi<_UnidadMedidaResponse> = yield call(
            unidadMedidaRequest.delete,
            payload,
        );
        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Unidad medida eliminado correctamente.',
                    type: 'success',
                }),
            );
            yield put(
                actions.administracion.catalogos.unidadMedidaActions.getSearchUnidadMedida({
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
        console.log('FALLO AL ELIMINAR UNIDAD MEDIDA ', error);
    }
}

function* setUpdatetOrderColumns({ payload }: PayloadAction<_OrderColumnsRequest[]>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            unidadMedidaRequest.updatePreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.unidadMedidaActions.getOrderColumns(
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

export function* watchUnidadMedidaSagas() {
    yield takeLatest(
        actions.administracion.catalogos.unidadMedidaActions.getOrderColumns.type,
        getPreferences,
    );
    yield takeLatest(
        actions.administracion.catalogos.unidadMedidaActions.getSearchUnidadMedida.type,
        getSearchUnidadesMedidia,
    );
    yield takeLatest(
        actions.administracion.catalogos.unidadMedidaActions.addUnidadMedida.type,
        addUnidadesMedidia,
    );
    yield takeLatest(
        actions.administracion.catalogos.unidadMedidaActions.updateUnidadMedida.type,
        updateUnidadesMedidia,
    );
    yield takeLatest(
        actions.administracion.catalogos.unidadMedidaActions.deleteUnidadMedida.type,
        deleteUnidadesMedidia,
    );
    yield takeLatest(
        actions.administracion.catalogos.unidadMedidaActions.setUpdatetOrderColumns.type,
        setUpdatetOrderColumns,
    );
}
