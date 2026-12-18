import { call, put, select, takeLatest } from 'redux-saga/effects';
import type { PayloadAction } from '@reduxjs/toolkit';

import type {
    _AlmacenBolsaSearchParams,
    _AlmacenBolsaSearchResponse,
    _AlmacenBolsasSummary,
    _AlmacenBolsaSummaryFilters,
} from 'models/bancoDeSangre/almacenBolsas';
import type {
    _OrderColumns,
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';

import type { RootState } from 'store/index';
import { actions } from 'store/slices';
import { mapAlmacenBolsaPreferences } from 'utils/mappers/almacenBolsas';
import { almacenBolsasRequest } from './almacenBolsasRequest';
import {
    getCatalogDependencies,
    getCatalogDependenciesValidation,
    getCatalogs,
} from 'store/sagas/administracion/catalogos/baseCatalog/sagaCatalog';

const vistaIdSelector = (state: RootState) => state.bancoDeSangre.almacenBolsas.vistaId;

const getErrorMessage = (response: _ResponseApi<unknown>, fallback: string): string =>
    ('errors' in response ? response.errors[0]?.message : undefined) ?? fallback;

const isHttp200Response = <T>(
    result: PromiseSettledResult<_ResponseApi<T>>,
): result is PromiseFulfilledResult<_ApiSuccess<T>> =>
    result.status === 'fulfilled' &&
    result.value.success &&
    result.value.status === 200;

const getResponseFailure = <T>(
    result: PromiseSettledResult<_ResponseApi<T>>,
    fallback: string,
): string | null => {
    if (result.status === 'rejected') {
        return result.reason instanceof Error ? result.reason.message : fallback;
    }

    if (!result.value.success) return getErrorMessage(result.value, fallback);
    if (result.value.status !== 200) {
        return `${fallback} (HTTP ${result.value.status ?? 'sin código'}).`;
    }

    return null;
};

const getSummaryFilters = (
    params: _AlmacenBolsaSearchParams,
): _AlmacenBolsaSummaryFilters => ({
    Almacen: true,
    Estatus: params.Estatus,
    Busqueda: params.Busqueda,
    TipoFragmentacionFk: params.TipoFragmentacionFk,
    ComponenteFk: params.ComponenteFk,
    BolsaSegura: params.BolsaSegura,
    IsCaducado: params.IsCaducado,
    BolsaClave: params.BolsaClave,
    Donador: params.Donador,
    GrupoSanguineoFk: params.GrupoSanguineoFk,
    GrupoRhFk: params.GrupoRhFk,
});

function* search({ payload }: PayloadAction<_AlmacenBolsaSearchParams>) {
    try {
        const [searchResult, summaryResult]: [
            PromiseSettledResult<_ResponseApi<_AlmacenBolsaSearchResponse>>,
            PromiseSettledResult<_ResponseApi<_AlmacenBolsasSummary>>,
        ] = yield call(
            almacenBolsasRequest.searchAndSummary,
            { ...payload, almacen: true },
            getSummaryFilters(payload),
        );

        if (!isHttp200Response(searchResult) || !isHttp200Response(summaryResult)) {
            const failures = [
                getResponseFailure(
                    searchResult,
                    'No fue posible obtener el almacén de bolsas.',
                ),
                getResponseFailure(
                    summaryResult,
                    'No fue posible obtener el resumen del almacén.',
                ),
            ].filter((message): message is string => message !== null);
            const message =
                failures.join(' ') ||
                'Las respuestas de búsqueda y resumen no concluyeron correctamente.';
            yield put(actions.bancoDeSangre.almacenBolsas.searchFailed(message));
            yield put(actions.general.setToast({ id: Date.now(), message, type: 'error' }));
            return;
        }

        const searchResponse = searchResult.value.data;
        const summaryResponse = summaryResult.value.data;

        yield put(
            actions.bancoDeSangre.almacenBolsas.getOrderColumns(
                searchResponse.metadata.vista.id,
            ),
        );
        yield put(
            actions.bancoDeSangre.almacenBolsas.setSearch({
                response: searchResponse,
                summary: summaryResponse,
            }),
        );
    } catch (error) {
        const message =
            error instanceof Error
                ? error.message
                : 'No fue posible obtener los resultados y el resumen del almacén.';
        yield put(actions.bancoDeSangre.almacenBolsas.searchFailed(message));
        yield put(actions.general.setToast({ id: Date.now(), message, type: 'error' }));
    }
}

function* getPreferences({ payload: vistaId }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            almacenBolsasRequest.getPreferences,
            vistaId,
        );

        if (response.success) {
            const columns: _OrderColumns[] = mapAlmacenBolsaPreferences(response.data);
            yield put(actions.bancoDeSangre.almacenBolsas.setOrderColumns(columns));
        } else {
            const message = getErrorMessage(
                response,
                'No fue posible cargar las preferencias de columnas.',
            );
            yield put(actions.bancoDeSangre.almacenBolsas.preferencesFailed(message));
            yield put(actions.general.setToast({ id: Date.now(), message, type: 'warning' }));
        }
    } catch (error) {
        console.log('ERROR ORDERCOLUMNS ALMACEN BOLSAS ', error);
        const message =
            'No fue posible cargar las preferencias de columnas. Se muestran las columnas predeterminadas.';
        yield put(actions.bancoDeSangre.almacenBolsas.preferencesFailed(message));
        yield put(actions.general.setToast({ id: Date.now(), message, type: 'warning' }));
    }
}

function* savePreferences({ payload }: PayloadAction<_OrderColumnsRequest[]>) {
    try {
        const vistaId: number | null = yield select(vistaIdSelector);

        if (vistaId === null) {
            const message = 'No hay una vista disponible para guardar las columnas.';
            yield put(actions.bancoDeSangre.almacenBolsas.saveOrderColumnsFailed(message));
            yield put(actions.general.setToast({ id: Date.now(), message, type: 'warning' }));
            return;
        }

        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            almacenBolsasRequest.updatePreferences,
            vistaId,
            payload,
        );

        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Preferencias de columnas actualizadas.',
                    type: 'success',
                }),
            );
            yield put(actions.bancoDeSangre.almacenBolsas.getOrderColumns(vistaId));
        } else {
            const message = getErrorMessage(
                response,
                'No fue posible guardar las preferencias de columnas.',
            );
            yield put(actions.bancoDeSangre.almacenBolsas.saveOrderColumnsFailed(message));
            yield put(actions.general.setToast({ id: Date.now(), message, type: 'error' }));
        }
    } catch (error) {
        console.log('ERROR UPDATE PREFERENCES ALMACEN BOLSAS ', error);
        const message = 'Error al actualizar las preferencias de columnas.';
        yield put(actions.bancoDeSangre.almacenBolsas.saveOrderColumnsFailed(message));
        yield put(actions.general.setToast({ id: Date.now(), message, type: 'error' }));
    }
}

export function* watchAlmacenBolsasSaga() {
    yield takeLatest(
        actions.bancoDeSangre.almacenBolsas.getCatalogDependencies.type,
        getCatalogDependencies(actions.bancoDeSangre.almacenBolsas.setCatalogDependencies),
    );
    yield takeLatest(
        actions.bancoDeSangre.almacenBolsas.getCatalogDependenciesValidation.type,
        getCatalogDependenciesValidation(
            actions.bancoDeSangre.almacenBolsas.setCatalogDependenciesValidation,
        ),
    );
    yield takeLatest(actions.bancoDeSangre.almacenBolsas.getCatalogs.type, getCatalogs);
    yield takeLatest(actions.bancoDeSangre.almacenBolsas.search.type, search);
    yield takeLatest(actions.bancoDeSangre.almacenBolsas.getOrderColumns.type, getPreferences);
    yield takeLatest(actions.bancoDeSangre.almacenBolsas.saveOrderColumns.type, savePreferences);
}
