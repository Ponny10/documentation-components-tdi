import { call, put, select, takeLatest } from 'redux-saga/effects';
import type { PayloadAction } from '@reduxjs/toolkit';

import { actions } from 'store/slices';
import type { RootState } from 'store/index';
import { anticoagulanteMapper } from './anticoagulanteMapper';
import { anticoagulanteRequest } from './anticoagulanteRequest';
import type { _AnticoagulanteResponse } from 'models/administracion/catalogos/anticoagulante';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import type { _SchemaAnticoagulante } from 'pages/administracion/catalogos/anticoagulante/schemaAnticoagulante';
import { apiCall } from 'src/utils/sagaUtils';

const pagination = (state: RootState) =>
    state.administracion.catalogos.anticoagulanteReducer.response.data.info;

function* getPreferences({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            anticoagulanteRequest.getPreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.anticoagulanteActions.setOrderColumns(
                    anticoagulanteMapper.fromApiOrderColumns(response.data),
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
        console.log('ERROR ORDERCOLUMNS ANTICOAGULANTE ', error);
    }
}

function* getSearchAnticoagulante({ payload }: PayloadAction<_RequestParamsSearch>) {
    try {
        const response: _ResponseApi<_ResponseApiData<_AnticoagulanteResponse>> = yield call(
            anticoagulanteRequest.search,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.anticoagulanteActions.getOrderColumns(
                    response.data.metadata.vista.id,
                ),
            );
            yield put(
                actions.administracion.catalogos.anticoagulanteActions.setSearchAnticoagulante(
                    anticoagulanteMapper.fromApi(response.data),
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
        console.log('ERROR EN SEARCH ANTICOAGULANTE ', error);
    }
}

function* addAnticoagulante({ payload }: PayloadAction<_SchemaAnticoagulante>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_AnticoagulanteResponse> | null = yield* apiCall(
        anticoagulanteRequest.add,
        anticoagulanteMapper.toApi(payload),
    );
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Anticoagulante agregado correctamente.',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.anticoagulanteActions.getSearchAnticoagulante({
                busqueda: '',
                page: currentPage,
                pageSize: pageSize,
            }),
        );
    }
}

function* updateAnticoagulante({
    payload,
}: PayloadAction<_UpdateRequestCatalog<_SchemaAnticoagulante>>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_AnticoagulanteResponse> | null = yield* apiCall(
        anticoagulanteRequest.update,
        {
            catalogItemId: payload.catalogItemId,
            ...anticoagulanteMapper.toApi(payload),
        },
    );
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Anticoagulante actualizado correctamente.',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.anticoagulanteActions.getSearchAnticoagulante({
                busqueda: '',
                page: currentPage,
                pageSize: pageSize,
            }),
        );
    }
}

function* deleteAnticoagulante({ payload }: PayloadAction<number>) {
    try {
        const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
        const response: _ResponseApi<_AnticoagulanteResponse> = yield call(
            anticoagulanteRequest.delete,
            payload,
        );
        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Anticoagulante eliminado correctamente.',
                    type: 'success',
                }),
            );
            yield put(
                actions.administracion.catalogos.anticoagulanteActions.getSearchAnticoagulante({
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
        console.log('FALLO AL ELIMINAR ANTICOAGULANTE ', error);
    }
}

function* setUpdatetOrderColumns({ payload }: PayloadAction<_OrderColumnsRequest[]>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            anticoagulanteRequest.updatePreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.anticoagulanteActions.getOrderColumns(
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

export function* watchAnticoagulanteSagas() {
    yield takeLatest(
        actions.administracion.catalogos.anticoagulanteActions.getOrderColumns.type,
        getPreferences,
    );
    yield takeLatest(
        actions.administracion.catalogos.anticoagulanteActions.getSearchAnticoagulante.type,
        getSearchAnticoagulante,
    );
    yield takeLatest(
        actions.administracion.catalogos.anticoagulanteActions.addAnticoagulante.type,
        addAnticoagulante,
    );
    yield takeLatest(
        actions.administracion.catalogos.anticoagulanteActions.updateAnticoagulante.type,
        updateAnticoagulante,
    );
    yield takeLatest(
        actions.administracion.catalogos.anticoagulanteActions.deleteAnticoagulante.type,
        deleteAnticoagulante,
    );
    yield takeLatest(
        actions.administracion.catalogos.anticoagulanteActions.setUpdatetOrderColumns.type,
        setUpdatetOrderColumns,
    );
}
