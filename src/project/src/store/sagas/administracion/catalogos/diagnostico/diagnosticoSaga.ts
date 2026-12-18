import { call, put, select, takeLatest } from 'redux-saga/effects';
import type { PayloadAction } from '@reduxjs/toolkit';

import { actions } from 'store/slices';
import type { RootState } from 'store/index';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import { diagnosticoRequest } from './diagnosticoRequest';
import { diagnosticoMapper } from './diagnosticoMapper';
import type {
    _DiagnosticoComboResponse,
    _DiagnosticoComboSearch,
    _DiagnosticoResponse,
} from 'models/administracion/catalogos/diagnostico';
import type { _SchemaDiagnostico } from 'pages/administracion/catalogos/diagnostico/schemaDiagnostico';
import { apiCall } from 'src/utils/sagaUtils';

const pagination = (state: RootState) =>
    state.administracion.catalogos.diagnosticoReducer.response.data.info;

function* getPreferences({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            diagnosticoRequest.getPreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.diagnosticoActions.setOrderColumns(
                    diagnosticoMapper.fromApiOrderColumns(response.data),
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
        console.log('ERROR ORDERCOLUMNS DIAGNOSTICO ', error);
    }
}

function* getSearchDiagnostico({ payload }: PayloadAction<_RequestParamsSearch>) {
    try {
        const response: _ResponseApi<_ResponseApiData<_DiagnosticoResponse>> = yield call(
            diagnosticoRequest.search,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.diagnosticoActions.getOrderColumns(
                    response.data.metadata.vista.id,
                ),
            );
            yield put(
                actions.administracion.catalogos.diagnosticoActions.setSearchDiagnostico(
                    diagnosticoMapper.fromApi(response.data),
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
        console.log('ERROR EN SEARCH DIAGNOSTICO ', error);
    }
}

function* getSearchDiagnosticoCombo({ payload }: PayloadAction<_DiagnosticoComboSearch>) {
    try {
        const response: _ResponseApi<_DiagnosticoComboResponse> = yield call(
            diagnosticoRequest.searchCombo,
            payload,
        );

        if (response.success) {
            yield put(
                actions.administracion.catalogos.diagnosticoActions.setSearchDiagnosticoCombo(
                    response.data,
                ),
            );
        }
    } catch (error) {
        console.log('ERROR EN SEARCH DIAGNOSTICO COMBO ', error);
    }
}

function* addDiagnostico({ payload }: PayloadAction<_SchemaDiagnostico>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_DiagnosticoResponse> | null = yield* apiCall(
        diagnosticoRequest.add,
        diagnosticoMapper.toApi(payload),
    );
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Diagnostico agregado correctamente.',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.diagnosticoActions.getSearchDiagnostico({
                busqueda: '',
                page: currentPage,
                pageSize: pageSize,
            }),
        );
    }
}

function* updateDiagnostico({ payload }: PayloadAction<_UpdateRequestCatalog<_SchemaDiagnostico>>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_DiagnosticoResponse> | null = yield* apiCall(
        diagnosticoRequest.update,
        {
            catalogItemId: payload.catalogItemId,
            ...diagnosticoMapper.toApi(payload),
        },
    );
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Diagnostico actualizado correctamente.',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.diagnosticoActions.getSearchDiagnostico({
                busqueda: '',
                page: currentPage,
                pageSize: pageSize,
            }),
        );
    }
}

function* deleteDiagnostico({ payload }: PayloadAction<number>) {
    try {
        const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
        const response: _ResponseApi<_DiagnosticoResponse> = yield call(
            diagnosticoRequest.delete,
            payload,
        );
        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Diagnostico eliminado correctamente.',
                    type: 'success',
                }),
            );
            yield put(
                actions.administracion.catalogos.diagnosticoActions.getSearchDiagnostico({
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
        console.log('FALLO AL ELIMINAR DIAGNOSTICO ', error);
    }
}

function* setUpdatetOrderColumns({ payload }: PayloadAction<_OrderColumnsRequest[]>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            diagnosticoRequest.updatePreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.diagnosticoActions.getOrderColumns(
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
        console.log('ERROR ACTUALIZAR PREFERENCIAS DIAGNOSTICO', error);
    }
}

export function* watchDiagnosticoSagas() {
    yield takeLatest(
        actions.administracion.catalogos.diagnosticoActions.getOrderColumns.type,
        getPreferences,
    );
    yield takeLatest(
        actions.administracion.catalogos.diagnosticoActions.getSearchDiagnostico.type,
        getSearchDiagnostico,
    );
    yield takeLatest(
        actions.administracion.catalogos.diagnosticoActions.getSearchDiagnosticoCombo.type,
        getSearchDiagnosticoCombo,
    );
    yield takeLatest(
        actions.administracion.catalogos.diagnosticoActions.addDiagnostico.type,
        addDiagnostico,
    );
    yield takeLatest(
        actions.administracion.catalogos.diagnosticoActions.updateDiagnostico.type,
        updateDiagnostico,
    );
    yield takeLatest(
        actions.administracion.catalogos.diagnosticoActions.deleteDiagnostico.type,
        deleteDiagnostico,
    );
    yield takeLatest(
        actions.administracion.catalogos.diagnosticoActions.setUpdatetOrderColumns.type,
        setUpdatetOrderColumns,
    );
}
