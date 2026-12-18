import { call, put, select, takeLatest } from 'redux-saga/effects';
import type { PayloadAction } from '@reduxjs/toolkit';

import { actions } from 'store/slices';
import type { RootState } from 'store/index';

import type {
    _TipoTransporte,
    _TipoTransporteResponse,
} from 'models/administracion/catalogos/tipoTransporte';
import { tipoTransporteRequest } from './tipoTransporteRequest';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import { tipoTransporteMapper } from './tipoTransporteMapper';
import type { _SchemaTipoTransporte } from 'pages/administracion/catalogos/tipoTransporte/schemaTipoTransporte';
import { apiCall } from 'src/utils/sagaUtils';

const pagination = (state: RootState) =>
    state.administracion.catalogos.tipoTransporteReducer.response.data.info;

function* getPreferences({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            tipoTransporteRequest.getPreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.tipoTransporteActions.setOrderColumns(
                    tipoTransporteMapper.fromApiOrderColumns(response.data),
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
        console.log('ERROR ORDERCOLUMNS TIPO TRANSPORTE ', error);
    }
}

function* getSearchTipoTransporte({ payload }: PayloadAction<_RequestParamsSearch>) {
    try {
        const response: _ResponseApi<_ResponseApiData<_TipoTransporteResponse>> = yield call(
            tipoTransporteRequest.search,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.tipoTransporteActions.getOrderColumns(
                    response.data.metadata.vista.id,
                ),
            );
            yield put(
                actions.administracion.catalogos.tipoTransporteActions.setSearchTipoTransporte(
                    tipoTransporteMapper.fromApi(response.data),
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
        console.log('ERROR EN SEARCH TIPO TRANSPORTE', error);
    }
}

function* addTipoTransporte({ payload }: PayloadAction<_SchemaTipoTransporte>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_TipoTransporteResponse> | null = yield* apiCall(
        tipoTransporteRequest.add,
        tipoTransporteMapper.toApi(payload),
    );
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Tipo transporte agregado correctamente.',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.tipoTransporteActions.getSearchTipoTransporte({
                busqueda: '',
                page: currentPage,
                pageSize: pageSize,
            }),
        );
    }
}

function* updateTipoTransporte({
    payload,
}: PayloadAction<_UpdateRequestCatalog<_SchemaTipoTransporte>>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_TipoTransporteResponse> | null = yield* apiCall(
        tipoTransporteRequest.update,
        {
            catalogItemId: payload.catalogItemId,
            ...tipoTransporteMapper.toApi(payload),
        },
    );
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Tipo transporte actualizado correctamente.',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.tipoTransporteActions.getSearchTipoTransporte({
                busqueda: '',
                page: currentPage,
                pageSize: pageSize,
            }),
        );
    }
}

function* deleteTipoTransporte({ payload }: PayloadAction<number>) {
    try {
        const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
        const response: _ResponseApi<_TipoTransporteResponse> = yield call(
            tipoTransporteRequest.delete,
            payload,
        );
        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Tipo transporte eliminado correctamente.',
                    type: 'success',
                }),
            );
            yield put(
                actions.administracion.catalogos.tipoTransporteActions.getSearchTipoTransporte({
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
        console.log('FALLO AL ELIMINAR TIPO TRANSPORTE ', error);
    }
}
function* setUpdatetOrderColumns({ payload }: PayloadAction<_OrderColumnsRequest[]>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            tipoTransporteRequest.updatePreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.tipoTransporteActions.getOrderColumns(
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
        console.log('ERROR ACTUALIZAR PREFERENCIAS TIPO TRANSPORTE', error);
    }
}
export function* watchTipoTransporteSagas() {
    yield takeLatest(
        actions.administracion.catalogos.tipoTransporteActions.getOrderColumns.type,
        getPreferences,
    );
    yield takeLatest(
        actions.administracion.catalogos.tipoTransporteActions.getSearchTipoTransporte.type,
        getSearchTipoTransporte,
    );
    yield takeLatest(
        actions.administracion.catalogos.tipoTransporteActions.addTipoTransporte.type,
        addTipoTransporte,
    );
    yield takeLatest(
        actions.administracion.catalogos.tipoTransporteActions.updateTipoTransporte.type,
        updateTipoTransporte,
    );
    yield takeLatest(
        actions.administracion.catalogos.tipoTransporteActions.deleteTipoTransporte.type,
        deleteTipoTransporte,
    );
    yield takeLatest(
        actions.administracion.catalogos.tipoTransporteActions.setUpdatetOrderColumns.type,
        setUpdatetOrderColumns,
    );
}
