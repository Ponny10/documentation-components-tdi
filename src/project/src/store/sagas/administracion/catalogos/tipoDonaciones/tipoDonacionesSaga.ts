import { call, put, select, takeLatest } from 'redux-saga/effects';
import type { PayloadAction } from '@reduxjs/toolkit';

import { actions } from 'store/slices';
import type { RootState } from 'store/index';
import { tipoDonacionesRequest } from './tipoDonacionesRequest';
import type { _TipoDonacionResponse } from 'models/administracion/catalogos/tiposDonacion';
import type { _SchemaTipoDonacion } from 'pages/administracion/catalogos/tipoDonaciones/schemaTipoDonacion';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import { tipoDonacionesMapper } from './tipoDonacionesMapper';
import { apiCall } from 'src/utils/sagaUtils';

const pagination = (state: RootState) =>
    state.administracion.catalogos.tipoDonacionReducer.response.data.info;

function* getPreferences({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            tipoDonacionesRequest.getPreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.tipoDonacionActions.setOrderColumns(
                    tipoDonacionesMapper.fromApiOrderColumns(response.data),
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
        console.log('ERROR ORDERCOLUMNS TIPO DONACION ', error);
    }
}

function* getSearchTipoDonaciones({ payload }: PayloadAction<_RequestParamsSearch>) {
    try {
        const response: _ResponseApi<_ResponseApiData<_TipoDonacionResponse>> = yield call(
            tipoDonacionesRequest.search,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.tipoDonacionActions.getOrderColumns(
                    response.data.metadata.vista.id,
                ),
            );
            yield put(
                actions.administracion.catalogos.tipoDonacionActions.setSearchTipoDonaciones(
                    tipoDonacionesMapper.fromApi(response.data),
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
        console.log('ERROR EN SEARCH TIPO DONACIONES ', error);
    }
}

function* addTipoDonacion({ payload }: PayloadAction<_SchemaTipoDonacion>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_TipoDonacionResponse> | null = yield* apiCall(
        tipoDonacionesRequest.add,
        tipoDonacionesMapper.toApi(payload),
    );
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Tipo Donación agregado correctamente.',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.tipoDonacionActions.getSearchTipoDonaciones({
                busqueda: '',
                page: currentPage,
                pageSize: pageSize,
            }),
        );
    }
}

function* updatedTipoDonacion({
    payload,
}: PayloadAction<_UpdateRequestCatalog<_SchemaTipoDonacion>>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_TipoDonacionResponse> | null = yield* apiCall(
        tipoDonacionesRequest.update,
        {
            catalogItemId: payload.catalogItemId,
            ...tipoDonacionesMapper.toApi(payload),
        },
    );
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Tipo donación actualizado correctamente.',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.tipoDonacionActions.getSearchTipoDonaciones({
                busqueda: '',
                page: currentPage,
                pageSize: pageSize,
            }),
        );
    }
}

function* deleteTipoDonacion({ payload }: PayloadAction<number>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_TipoDonacionResponse> | null = yield* apiCall(
        tipoDonacionesRequest.delete,
        payload,
    );
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Tipo donación eliminado correctamente.',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.tipoDonacionActions.getSearchTipoDonaciones({
                busqueda: '',
                page: currentPage,
                pageSize: pageSize,
            }),
        );
    }
}

function* setUpdatetOrderColumns({ payload }: PayloadAction<_OrderColumnsRequest[]>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            tipoDonacionesRequest.updatePreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.tipoDonacionActions.getOrderColumns(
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
        console.log('ERROR ACTUALIZAR PREFERENCIAS TIPO DONACION', error);
    }
}

export function* watchTipoDonacionSagas() {
    yield takeLatest(
        actions.administracion.catalogos.tipoDonacionActions.getOrderColumns.type,
        getPreferences,
    );
    yield takeLatest(
        actions.administracion.catalogos.tipoDonacionActions.getSearchTipoDonaciones.type,
        getSearchTipoDonaciones,
    );
    yield takeLatest(
        actions.administracion.catalogos.tipoDonacionActions.addTipoDonacion.type,
        addTipoDonacion,
    );
    yield takeLatest(
        actions.administracion.catalogos.tipoDonacionActions.updateTipoDonacion.type,
        updatedTipoDonacion,
    );
    yield takeLatest(
        actions.administracion.catalogos.tipoDonacionActions.deleteTipoDonacion.type,
        deleteTipoDonacion,
    );
    yield takeLatest(
        actions.administracion.catalogos.tipoDonacionActions.setUpdatetOrderColumns.type,
        setUpdatetOrderColumns,
    );
}
