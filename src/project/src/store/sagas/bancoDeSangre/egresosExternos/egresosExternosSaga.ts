import { call, put, select, takeLatest } from 'redux-saga/effects';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { RootState } from 'store/index';

import { actions } from 'store/slices';
import { egresosExternosRequest } from './egresosExternosRequest';
import type {
    _AlmacenBolsaSearchParams,
    _AlmacenBolsaSearchResponse,
} from 'models/bancoDeSangre/almacenBolsas';
import type {
    _EgresoExternoRequest,
    _DeleteEgresoExternoRequest,
    _EgresoExternoResponse,
    _EgresoExternoSearch,
} from 'models/bancoDeSangre/egresosExternos';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import { baseCatalogMapper } from 'src/utils/mappers/baseCatalogs';
import { apiCall } from 'src/utils/sagaUtils';
import {
    getCatalogDependencies,
    getCatalogDependenciesValidation,
    getCatalogs,
} from 'store/sagas/administracion/catalogos/baseCatalog/sagaCatalog';

const showToast = (message: string, type: 'error' | 'warning' | 'success' | 'info' = 'error') =>
    actions.general.setToast({
        id: Date.now(),
        message,
        type,
    });

function* getPreferences({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            egresosExternosRequest.getPreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.bancoDeSangre.egresosExternos.setOrderColumns(
                    baseCatalogMapper.fromApiOrderColumns(response.data),
                ),
            );
            return;
        }

        yield put(showToast(response.errors[0]?.message ?? 'No fue posible obtener encabezados.'));
    } catch (error) {
        console.error('ERROR ORDERCOLUMNS EGRESOS EXTERNOS', error);
        yield put(showToast('No fue posible obtener encabezados.'));
    }
}

function* getEgresosExternosSearch({ payload }: PayloadAction<_EgresoExternoSearch>) {
    try {
        const response: _ResponseApi<_ResponseApiData<_EgresoExternoResponse>> = yield call(
            egresosExternosRequest.getEgresosExternosSearch,
            payload,
        );

        if (response.success) {
            yield put(
                actions.bancoDeSangre.egresosExternos.getOrderColumns(
                    response.data.metadata.vista.id,
                ),
            );
            yield put(
                actions.bancoDeSangre.egresosExternos.setEgresosExternosSearch(response.data),
            );
        } else {
            yield put(showToast(response.errors[0].message));
        }
    } catch (error) {
        console.log('ERROR AL OBTENER EGRESOS EXTERNOS', error);
    }
}

function* deleteEgresoExterno({ payload }: PayloadAction<_DeleteEgresoExternoRequest>) {
    try {
        const response: _ResponseApi<null> = yield call(
            egresosExternosRequest.deleteEgresoExterno,
            payload.id,
        );

        if (response.success) {
            const { currentPage, pageSize } = (yield select(
                (state: RootState) => state.bancoDeSangre.egresosExternos.response.data.info,
            )) as Pick<_PaginationInfo, 'currentPage' | 'pageSize'>;
            yield put(
                actions.bancoDeSangre.egresosExternos.getEgresosExternosSearch({
                    busqueda: payload.busqueda ?? '',
                    page: currentPage,
                    pageSize,
                }),
            );
            yield put(showToast('Egreso externo eliminado correctamente.', 'success'));
            return;
        }

        yield put(showToast(response.errors[0]?.message ?? 'No fue posible eliminar el egreso.'));
    } catch (error) {
        console.error('ERROR AL ELIMINAR EGRESO EXTERNO', error);
        yield put(showToast('No fue posible eliminar el egreso externo.'));
    }
}

function* searchBolsas({ payload }: PayloadAction<_AlmacenBolsaSearchParams>) {
    try {
        yield put(actions.bancoDeSangre.egresosExternos.setSearchBolsasLoading(true));
        const response: _ResponseApi<_AlmacenBolsaSearchResponse> = yield call(
            egresosExternosRequest.searchBolsas,
            payload,
        );
        if (response.success) {
            yield put(actions.bancoDeSangre.egresosExternos.setSearchBolsas(response.data));
            return;
        }
        yield put(actions.bancoDeSangre.egresosExternos.setSearchBolsasLoading(false));
        yield put(showToast(response.errors[0]?.message ?? 'No fue posible obtener las bolsas.'));
    } catch (error) {
        console.error('ERROR AL BUSCAR BOLSAS PARA EGRESO EXTERNO', error);
        yield put(actions.bancoDeSangre.egresosExternos.setSearchBolsasLoading(false));
        yield put(showToast('No fue posible obtener las bolsas.'));
    }
}

function* createEgresoExterno({ payload }: PayloadAction<_EgresoExternoRequest>) {
    try {
        const response: _ResponseApi<_EgresoExternoResponse> = yield call(
            egresosExternosRequest.create,
            payload,
        );
        if (!response.success) {
            yield put(showToast(response.errors[0]?.message ?? 'No fue posible guardar el egreso.'));
            return;
        }

        const { currentPage, pageSize } = (yield select(
            (state: RootState) => state.bancoDeSangre.egresosExternos.response.data.info,
        )) as Pick<_PaginationInfo, 'currentPage' | 'pageSize'>;
        yield put(actions.bancoDeSangre.egresosExternos.setCreateSuccess(true));
        yield put(showToast('Egreso externo guardado correctamente.', 'success'));
        yield put(
            actions.bancoDeSangre.egresosExternos.getEgresosExternosSearch({
                busqueda: '',
                page: currentPage,
                pageSize,
            }),
        );
    } catch (error) {
        console.error('ERROR AL GUARDAR EGRESO EXTERNO', error);
        yield put(showToast('No fue posible guardar el egreso externo.'));
    }
}

function* getEgresoExternoByClave({ payload }: PayloadAction<string>) {
    try {
        const response: _ResponseApi<_EgresoExternoResponse> = yield call(
            egresosExternosRequest.getByClave,
            payload,
        );
        if (response.success) {
            yield put(actions.bancoDeSangre.egresosExternos.setEgresoExternoByClave(response.data));
            return;
        }
        yield put(actions.bancoDeSangre.egresosExternos.setEgresoExternoByClave(null));
        yield put(showToast(response.errors[0]?.message ?? 'No fue posible consultar el egreso.'));
    } catch (error) {
        console.error('ERROR AL CONSULTAR EGRESO EXTERNO', error);
        yield put(actions.bancoDeSangre.egresosExternos.setEgresoExternoByClave(null));
        yield put(showToast('No fue posible consultar el egreso externo.'));
    }
}

function* setUpdatetOrderColumns({ payload }: PayloadAction<_OrderColumnsRequest[]>) {
    if (!payload[0]) return;

    const response: _ResponseApi<_OrderColumnsResponse[]> | null = yield* apiCall(
        egresosExternosRequest.updatePreferences,
        payload,
    );
    if (response) {
        yield put(actions.bancoDeSangre.ingresosExternos.getOrderColumns(payload[0].vistaId));
        yield put(showToast('Preferencias de columnas actualizadas.', 'success'));
    }
}

function* printComprobante({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<null> = yield call(
            egresosExternosRequest.printComprobante,
            payload,
        );

        if (response.success) {
            yield put(showToast('Comprobante enviado a impresión correctamente.', 'success'));
            return;
        }

        yield put(showToast(response.errors[0].message));
    } catch (error) {
        console.log('ERROR PRINT EGRESOS EXTERNOS', error);
    }
}

function* viewComprobante({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<{ url: string }> = yield call(
            egresosExternosRequest.viewComprobante,
            payload,
        );

        if (response.success) {
            window.open(response.data.url, '_blank', 'noopener,noreferrer');
            return;
        }

        yield put(showToast(response.errors[0].message));
    } catch (error) {
        console.log('ERROR VIEW EGRESOS EXTERNOS', error);
    }
}

export function* watchEgresosExternosSaga() {
    yield takeLatest(
        actions.bancoDeSangre.egresosExternos.getCatalogDependencies.type,
        getCatalogDependencies(actions.bancoDeSangre.egresosExternos.setCatalogDependencies),
    );
    yield takeLatest(
        actions.bancoDeSangre.egresosExternos.getCatalogDependenciesValidation.type,
        getCatalogDependenciesValidation(
            actions.bancoDeSangre.egresosExternos.setCatalogDependenciesValidation,
        ),
    );
    yield takeLatest(actions.bancoDeSangre.egresosExternos.getCatalogs.type, getCatalogs);
    yield takeLatest(
        actions.bancoDeSangre.egresosExternos.getEgresosExternosSearch,
        getEgresosExternosSearch,
    );
    yield takeLatest(
        actions.bancoDeSangre.egresosExternos.deleteEgresoExterno.type,
        deleteEgresoExterno,
    );
    yield takeLatest(actions.bancoDeSangre.egresosExternos.searchBolsas.type, searchBolsas);
    yield takeLatest(
        actions.bancoDeSangre.egresosExternos.createEgresoExterno.type,
        createEgresoExterno,
    );
    yield takeLatest(
        actions.bancoDeSangre.egresosExternos.getEgresoExternoByClave.type,
        getEgresoExternoByClave,
    );
    yield takeLatest(actions.bancoDeSangre.egresosExternos.getOrderColumns.type, getPreferences);
    yield takeLatest(
        actions.bancoDeSangre.egresosExternos.setUpdatetOrderColumns.type,
        setUpdatetOrderColumns,
    );
    yield takeLatest(actions.bancoDeSangre.egresosExternos.printComprobante.type, printComprobante);
    yield takeLatest(actions.bancoDeSangre.egresosExternos.viewComprobante.type, viewComprobante);
}
