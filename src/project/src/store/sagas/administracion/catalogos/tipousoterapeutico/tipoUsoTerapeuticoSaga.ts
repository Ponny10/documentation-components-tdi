import { call, put, select, takeLatest } from 'redux-saga/effects';
import type { PayloadAction } from '@reduxjs/toolkit';

import { actions } from 'store/slices';
import type { RootState } from 'store/index';
import { tipoUsoTerapeuticoMapper } from './tipoUsoTerapeuticoMapper';
import { tipoUsoTerapeuticoRequest } from './tipoUsoTerapeuticoRequest';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import type { _SchemaTipoUsoTerapeutico } from 'pages/administracion/catalogos/tipousoTerapeutico/schemaTipoUsoTerapeutico';
import type { _TipoUsoTerapeuticoResponse } from 'models/administracion/catalogos/tipousoterapeutico';
import { apiCall } from 'src/utils/sagaUtils';

const pagination = (state: RootState) =>
    state.administracion.catalogos.tipoUsoTerapeuticoReducer.response.data.info;

function* getPreferences({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            tipoUsoTerapeuticoRequest.getPreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.tipoUsoTerapeuticoActions.setOrderColumns(
                    tipoUsoTerapeuticoMapper.fromApiOrderColumns(response.data),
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
        console.log('ERROR ORDERCOLUMNS TIPO USO TERAPEUTICO ', error);
    }
}

function* getSearchTipoUsoTerapeutico({ payload }: PayloadAction<_RequestParamsSearch>) {
    try {
        const response: _ResponseApi<_ResponseApiData<_TipoUsoTerapeuticoResponse>> = yield call(
            tipoUsoTerapeuticoRequest.search,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.tipoUsoTerapeuticoActions.getOrderColumns(
                    response.data.metadata.vista.id,
                ),
            );
            yield put(
                actions.administracion.catalogos.tipoUsoTerapeuticoActions.setSearchTipoUsoTerapeutico(
                    tipoUsoTerapeuticoMapper.fromApi(response.data),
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
        console.log('ERROR EN SEARCH TIPO USO TERAPEUTICO', error);
    }
}

function* addTipoUsoTerapeutico({ payload }: PayloadAction<_SchemaTipoUsoTerapeutico>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_TipoUsoTerapeuticoResponse> | null = yield* apiCall(
        tipoUsoTerapeuticoRequest.add,
        payload,
    );
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Tipo uso terapeutico agregado correctamente.',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.tipoUsoTerapeuticoActions.getSearchTipoUsoTerapeutico({
                busqueda: '',
                page: currentPage,
                pageSize: pageSize,
            }),
        );
    }
}

function* updateTipoUsoTerapeutico({
    payload,
}: PayloadAction<_UpdateRequestCatalog<_SchemaTipoUsoTerapeutico>>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_TipoUsoTerapeuticoResponse> | null = yield* apiCall(
        tipoUsoTerapeuticoRequest.update,
        payload,
    );
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Tipo Uso Terapeutico actualizado correctamente.',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.tipoUsoTerapeuticoActions.getSearchTipoUsoTerapeutico({
                busqueda: '',
                page: currentPage,
                pageSize: pageSize,
            }),
        );
    }
}

function* deleteTipoUsoTerapeutico({ payload }: PayloadAction<number>) {
    try {
        const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
        const response: _ResponseApi<_TipoUsoTerapeuticoResponse> = yield call(
            tipoUsoTerapeuticoRequest.delete,
            payload,
        );
        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Tipo uso terapeutico eliminado correctamente.',
                    type: 'success',
                }),
            );
            yield put(
                actions.administracion.catalogos.tipoUsoTerapeuticoActions.getSearchTipoUsoTerapeutico(
                    {
                        busqueda: '',
                        page: currentPage,
                        pageSize: pageSize,
                    },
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
        console.log('FALLO AL ELIMINAR TIPO USO TERAPEUTICO ', error);
    }
}

function* setUpdatetOrderColumns({ payload }: PayloadAction<_OrderColumnsRequest[]>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            tipoUsoTerapeuticoRequest.updatePreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.tipoUsoTerapeuticoActions.getOrderColumns(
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
        console.log('ERROR ACTUALIZAR PREFERENCIAS TIPO USO TERAPEUTICO', error);
    }
}

export function* watchTipoUsoTerapeuticoSagas() {
    yield takeLatest(
        actions.administracion.catalogos.tipoUsoTerapeuticoActions.getOrderColumns.type,
        getPreferences,
    );
    yield takeLatest(
        actions.administracion.catalogos.tipoUsoTerapeuticoActions.setUpdatetOrderColumns.type,
        setUpdatetOrderColumns,
    );
    yield takeLatest(
        actions.administracion.catalogos.tipoUsoTerapeuticoActions.getSearchTipoUsoTerapeutico.type,
        getSearchTipoUsoTerapeutico,
    );
    yield takeLatest(
        actions.administracion.catalogos.tipoUsoTerapeuticoActions.addTipoUsoTerapeutico.type,
        addTipoUsoTerapeutico,
    );
    yield takeLatest(
        actions.administracion.catalogos.tipoUsoTerapeuticoActions.updateTipoUsoTerapeutico.type,
        updateTipoUsoTerapeutico,
    );
    yield takeLatest(
        actions.administracion.catalogos.tipoUsoTerapeuticoActions.deleteTipoUsoTerapeutico.type,
        deleteTipoUsoTerapeutico,
    );
}
