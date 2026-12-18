import type { SagaIterator } from 'redux-saga';
import { call, put, select, takeLatest } from 'redux-saga/effects';
import type { PayloadAction } from '@reduxjs/toolkit';

import { actions } from 'store/slices';
import type { RootState } from 'store/index';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import { resultadoCalidadRequest } from './resultadoCalidadRequest';
import { resultadoCalidadMapper } from './resultadoCalidadMapper';
import type { _ResultadoCalidadResponse } from 'models/administracion/catalogos/resultadoCalidad';
import type { _SchemaResultadoCalidad } from 'pages/controlDeCalidad/controles/schemaResultadoCalidad';

const pagination = (state: RootState) =>
    state.administracion.catalogos.resultadoCalidadReducer.response.data.info;
const resultadoCalidadResults = (state: RootState) =>
    state.administracion.catalogos.resultadoCalidadReducer.response.data.results ?? [];

function* getPreferences({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            resultadoCalidadRequest.getPreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.resultadoCalidadActions.setOrderColumns(
                    resultadoCalidadMapper.fromApiOrderColumns(response.data),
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
        console.log('ERROR ORDERCOLUMNS RESULTADOS ', error);
    }
}

function* getSearchResultadoCalidad({ payload }: PayloadAction<_RequestParamsSearch>) {
    try {
        const response: _ResponseApi<_ResponseApiData<_ResultadoCalidadResponse>> = yield call(
            resultadoCalidadRequest.search,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.resultadoCalidadActions.getOrderColumns(
                    response.data.metadata.vista.id,
                ),
            );
            yield put(
                actions.administracion.catalogos.resultadoCalidadActions.setSearchResultadoCalidad(
                    resultadoCalidadMapper.fromApi(response.data),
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
        console.log('ERROR EN SEARCH RESULTADOS ', error);
    }
}

function* addResultadoCalidad({ payload }: PayloadAction<_SchemaResultadoCalidad>): SagaIterator {
    try {
        const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
        const response: _ResponseApi = yield call(
            resultadoCalidadRequest.add,
            resultadoCalidadMapper.toApi(payload),
        );
        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Resultado agregado correctamente.',
                    type: 'success',
                }),
            );
            yield put(
                actions.administracion.catalogos.resultadoCalidadActions.getSearchResultadoCalidad({
                    busqueda: '',
                    page: currentPage,
                    pageSize,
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
        console.log('ERROR AL AGREGAR RESULTADO ', error);
    }
}

function* updateResultadoCalidad({
    payload,
}: PayloadAction<_UpdateRequestCatalog<_SchemaResultadoCalidad>>): SagaIterator {
    try {
        const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
        const response: _ResponseApi = yield call(resultadoCalidadRequest.update, {
            catalogItemId: payload.catalogItemId,
            ...resultadoCalidadMapper.toApi(payload),
        });
        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Resultado actualizado correctamente.',
                    type: 'success',
                }),
            );
            yield put(
                actions.administracion.catalogos.resultadoCalidadActions.getSearchResultadoCalidad({
                    busqueda: '',
                    page: currentPage,
                    pageSize,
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
        console.log('ERROR AL ACTUALIZAR RESULTADO ', error);
    }
}

function* deleteResultadoCalidad({ payload }: PayloadAction<number>): SagaIterator {
    try {
        const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
        const currentResults: ReturnType<typeof resultadoCalidadResults> =
            yield select(resultadoCalidadResults);
        const response: _ResponseApi = yield call(resultadoCalidadRequest.delete, payload);
        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Resultado eliminado correctamente.',
                    type: 'success',
                }),
            );
            const parentId =
                currentResults.find((value) => value.resultadoCalidadId === payload)
                    ?.calidadResultadoFk ?? currentResults[0]?.calidadResultadoFk;
            if (parentId) {
                yield put(
                    actions.administracion.catalogos.resultadoCalidadActions.getSearchResultadoCalidad(
                        {
                            busqueda: '',
                            page: currentPage,
                            pageSize,
                        },
                    ),
                );
            }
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
        console.log('ERROR AL ELIMINAR RESULTADO ', error);
    }
}

function* setUpdatetOrderColumns({ payload }: PayloadAction<_OrderColumnsRequest[]>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            resultadoCalidadRequest.updatePreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.resultadoCalidadActions.getOrderColumns(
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
        console.log('ERROR PREFERENCIAS RESULTADO ', error);
    }
}

export function* watchResultadoCalidadSagas() {
    yield takeLatest(
        actions.administracion.catalogos.resultadoCalidadActions.getOrderColumns.type,
        getPreferences,
    );
    yield takeLatest(
        actions.administracion.catalogos.resultadoCalidadActions.getSearchResultadoCalidad.type,
        getSearchResultadoCalidad,
    );
    yield takeLatest(
        actions.administracion.catalogos.resultadoCalidadActions.addResultadoCalidad.type,
        addResultadoCalidad,
    );
    yield takeLatest(
        actions.administracion.catalogos.resultadoCalidadActions.updateResultadoCalidad.type,
        updateResultadoCalidad,
    );
    yield takeLatest(
        actions.administracion.catalogos.resultadoCalidadActions.deleteResultadoCalidad.type,
        deleteResultadoCalidad,
    );
    yield takeLatest(
        actions.administracion.catalogos.resultadoCalidadActions.setUpdatetOrderColumns.type,
        setUpdatetOrderColumns,
    );
}
