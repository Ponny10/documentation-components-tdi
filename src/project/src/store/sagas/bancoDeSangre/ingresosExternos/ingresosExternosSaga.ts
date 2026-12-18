import { call, put, select, takeLatest } from 'redux-saga/effects';
import type { Action, PayloadAction } from '@reduxjs/toolkit';

import { actions } from 'store/slices';
import { apiCall, withLoading } from 'utils/sagaUtils';
import { baseCatalogMapper } from 'utils/mappers/baseCatalogs';
import {
    getCatalogDependencies,
    getCatalogDependenciesValidation,
    getCatalogs,
} from 'store/sagas/administracion/catalogos/baseCatalog/sagaCatalog';
import { ingresosExternosRequest } from './ingresosExternosRequest';
import type {
    _GuardarIngresoExternoRequest,
    _IngresoExterno,
    _IngresoExternoComponentesResponse,
    _IngresoExternoLoadingKey,
    _IngresoExternoSaveRequest,
    _IngresoExternoSearchRequest,
    _IngresoExternoSearchResponse,
    _IngresoExternoVisualizar,
} from 'models/bancoDeSangre/ingresosExternos';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import type { RootState } from 'store/index';

const toast = (message: string, type: 'error' | 'success' = 'error') =>
    actions.general.setToast({ id: Date.now(), message, type });

const loading = (key: _IngresoExternoLoadingKey) => (value: boolean) =>
    actions.bancoDeSangre.ingresosExternos.setLoading({ key, value });

function* getPreferences({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            ingresosExternosRequest.getPreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.bancoDeSangre.ingresosExternos.setOrderColumns(
                    baseCatalogMapper.fromApiOrderColumns(response.data),
                ),
            );
            return;
        }

        yield put(toast(response.errors[0]?.message ?? 'No fue posible obtener encabezados.'));
    } catch (error) {
        console.error('ERROR ORDERCOLUMNS INGRESOS EXTERNOS', error);
        yield put(toast('No fue posible obtener encabezados.'));
    }
}

function* setUpdatetOrderColumns({ payload }: PayloadAction<_OrderColumnsRequest[]>) {
    if (!payload[0]) return;

    const response: _ResponseApi<_OrderColumnsResponse[]> | null = yield* apiCall(
        ingresosExternosRequest.updatePreferences,
        payload,
    );
    if (response) {
        yield put(actions.bancoDeSangre.ingresosExternos.getOrderColumns(payload[0].vistaId));
        yield put(toast('Preferencias de columnas actualizadas.', 'success'));
    }
}

function* search({ payload }: PayloadAction<_IngresoExternoSearchRequest>) {
    try {
        const response: _ResponseApi<_IngresoExternoSearchResponse> = yield call(
            ingresosExternosRequest.search,
            payload,
        );
        if (!response.success) {
            const message =
                ('errors' in response ? response.errors[0]?.message : undefined) ??
                'No fue posible obtener ingresos externos.';
            yield put(actions.bancoDeSangre.ingresosExternos.setSearchFailed());
            yield put(toast(message));
            return;
        }
        yield put(
            actions.bancoDeSangre.ingresosExternos.getOrderColumns(response.data.metadata.vista.id),
        );
        yield put(actions.bancoDeSangre.ingresosExternos.setSearch(response.data));
    } catch {
        yield put(actions.bancoDeSangre.ingresosExternos.setSearchFailed());
        yield put(toast('No fue posible obtener ingresos externos.'));
    }
}

function* getIngresoExternoVisualizar(action: Action) {
    if (!actions.bancoDeSangre.ingresosExternos.getIngresoExternoVisualizar.match(action)) return;

    const { payload } = action;
    try {
        const response: _ResponseApi<_IngresoExternoVisualizar> = yield call(
            ingresosExternosRequest.getById,
            payload,
        );
        if (!response.success) {
            const message =
                ('errors' in response ? response.errors[0]?.message : undefined) ??
                'No fue posible obtener el ingreso externo.';
            yield put(actions.bancoDeSangre.ingresosExternos.setIngresoExternoVisualizarFailed());
            yield put(toast(message));
            return;
        }

        yield put(
            actions.bancoDeSangre.ingresosExternos.setIngresoExternoVisualizar(response.data),
        );
    } catch {
        yield put(actions.bancoDeSangre.ingresosExternos.setIngresoExternoVisualizarFailed());
        yield put(toast('No fue posible obtener el ingreso externo.'));
    }
}

function* getComponentes(action: Action) {
    if (!actions.bancoDeSangre.ingresosExternos.getComponentes.match(action)) return;

    const { payload } = action;
    try {
        const response: _ResponseApi<_IngresoExternoComponentesResponse> = yield call(
            ingresosExternosRequest.getComponentes,
            payload,
        );
        if (!response.success) {
            const message =
                ('errors' in response ? response.errors[0]?.message : undefined) ??
                'No fue posible cargar componentes.';
            yield put(actions.bancoDeSangre.ingresosExternos.setComponentesFailed());
            yield put(toast(message));
            return;
        }

        yield put(actions.bancoDeSangre.ingresosExternos.setComponentes(response.data));
    } catch {
        yield put(actions.bancoDeSangre.ingresosExternos.setComponentesFailed());
        yield put(toast('No fue posible cargar componentes.'));
    }
}

function* guardarIngresoExterno({ payload }: PayloadAction<_GuardarIngresoExternoRequest>) {
    try {
        const response: Awaited<ReturnType<typeof ingresosExternosRequest.guardarIngresoExterno>> = yield call(
            ingresosExternosRequest.guardarIngresoExterno,
            payload,
        );
        if (!response.success) {
            const message =
                ('errors' in response ? response.errors[0]?.message : undefined) ??
                'No fue posible guardar ingreso externo manual.';
            yield put(toast(message));
            return;
        }

        const query: _IngresoExternoSearchRequest = yield select(
            (state: RootState) => state.bancoDeSangre.ingresosExternos.query,
        );
        yield put(actions.bancoDeSangre.ingresosExternos.setMutationSuccess('crear'));
        yield put(toast('Ingreso externo manual guardado correctamente', 'success'));
        yield put(actions.bancoDeSangre.ingresosExternos.search({ ...query, page: 1 }));
    } catch {
        yield put(toast('No fue posible guardar ingreso externo manual.'));
    }
}

function* save({ payload }: PayloadAction<_IngresoExternoSaveRequest>) {
    try {
        const response: _ResponseApi<_IngresoExterno> = yield call(
            ingresosExternosRequest.save,
            payload,
        );
        if (!response.success) {
            const message =
                ('errors' in response ? response.errors[0]?.message : undefined) ??
                'No fue posible guardar ingreso externo.';
            yield put(actions.bancoDeSangre.ingresosExternos.setMutationFailed());
            yield put(toast(message));
            return;
        }

        const mutation = payload.ingresoExternoId ? 'actualizar' : 'crear';
        const query: _IngresoExternoSearchRequest = yield select(
            (state: RootState) => state.bancoDeSangre.ingresosExternos.query,
        );
        yield put(actions.bancoDeSangre.ingresosExternos.setMutationSuccess(mutation));
        yield put(toast('Ingreso externo guardado correctamente.', 'success'));
        yield put(
            actions.bancoDeSangre.ingresosExternos.search({
                ...query,
                page: payload.ingresoExternoId ? query.page : 1,
            }),
        );
    } catch {
        yield put(actions.bancoDeSangre.ingresosExternos.setMutationFailed());
        yield put(toast('No fue posible guardar ingreso externo.'));
    }
}

export function* watchIngresosExternosSaga() {
    yield takeLatest(
        actions.bancoDeSangre.ingresosExternos.getCatalogDependencies.type,
        getCatalogDependencies(actions.bancoDeSangre.ingresosExternos.setCatalogDependencies),
    );
    yield takeLatest(
        actions.bancoDeSangre.ingresosExternos.getCatalogDependenciesValidation.type,
        getCatalogDependenciesValidation(
            actions.bancoDeSangre.ingresosExternos.setCatalogDependenciesValidation,
        ),
    );
    yield takeLatest(actions.bancoDeSangre.ingresosExternos.getCatalogs.type, getCatalogs);
    yield takeLatest(actions.bancoDeSangre.ingresosExternos.getOrderColumns.type, getPreferences);
    yield takeLatest(
        actions.bancoDeSangre.ingresosExternos.setUpdatetOrderColumns.type,
        setUpdatetOrderColumns,
    );
    const ingresosExternos = actions.bancoDeSangre.ingresosExternos;
    yield takeLatest(
        [ingresosExternos.getComponentes.type, ingresosExternos.clearIngresoExternoManual.type],
        getComponentes,
    );
    yield takeLatest(
        [
            ingresosExternos.getIngresoExternoVisualizar.type,
            ingresosExternos.clearIngresoExternoVisualizar.type,
        ],
        getIngresoExternoVisualizar,
    );
    yield takeLatest(actions.bancoDeSangre.ingresosExternos.search.type, search);
    yield takeLatest(actions.bancoDeSangre.ingresosExternos.save.type, save);
    yield takeLatest(
        actions.bancoDeSangre.ingresosExternos.guardarIngresoExterno.type,
        withLoading(loading('guardar'), guardarIngresoExterno),
    );
}
