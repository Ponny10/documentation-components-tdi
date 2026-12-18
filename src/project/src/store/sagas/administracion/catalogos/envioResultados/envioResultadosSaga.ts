import { call, put, select, takeLatest } from 'redux-saga/effects';
import type { PayloadAction } from '@reduxjs/toolkit';

import { actions } from 'store/slices';
import type { RootState } from 'store/index';
import { envioResultadosRequest } from './envioResultadosRequest';
import type {
    _EnvioResultados,
    _EnvioResultadosRequest,
    _EnvioResultadosResponse,
    _EnvioResultadosSelection,
    _EnvioResultadosUpdateOrdenResponse,
} from 'models/administracion/catalogos/envioResultados';
import type { _SchemaEnvioResultados } from 'pages/administracion/catalogos/envioResultados/schemaEnvioResultados';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import { envioResultadosMapper } from './envioResultadosMapper';
import {
    getCatalogDependencies,
    getCatalogDependenciesValidation,
    getCatalogs,
} from '../baseCatalog/sagaCatalog';
import type {
    _OrdenesMultiplesResponse,
    _RequestOrdenesMultiples,
} from 'models/laboratorio/ordenesMultiples';
import { ordenesMultiplesRequest } from 'store/sagas/laboratorio/ordenesMultiples/ordenesMultiplesRequest';
import { ordenesMultiplesMapper } from 'store/sagas/laboratorio/ordenesMultiples/ordenesMultiplesMapper';
import pagination from 'src/utils/hooks/pagination';
import type { _WarningContainer } from 'models/general';

const paginationEnvios = (state: RootState) =>
    state.administracion.catalogos.envioResultadosReducer.responseEnvios.data.info;

const paginationOrdenes = (state: RootState) =>
    state.administracion.catalogos.envioResultadosReducer.response.data.info;

const paginationDetalles = (state: RootState) =>
    state.administracion.catalogos.envioResultadosReducer.responseDetalles.data.info;

function* getPreferences({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            envioResultadosRequest.getPreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.envioResultadosActions.setOrderColumns(
                    envioResultadosMapper.fromApiOrderColumns(response.data),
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
        console.log('ERROR ORDERCOLUMNS ENVIO RESULTADOS ', error);
    }
}

function* getSearchEnvioResultados({ payload }: PayloadAction<_RequestParamsSearch>) {
    try {
        const response: _ResponseApi<_ResponseApiData<_EnvioResultadosResponse>> = yield call(
            envioResultadosRequest.search,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.envioResultadosActions.getOrderColumns(
                    response.data.metadata.vista.id,
                ),
            );
            yield put(
                actions.administracion.catalogos.envioResultadosActions.setSearchEnvioResultados(
                    envioResultadosMapper.fromApi(response.data),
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
        console.log('ERROR SEARCH RESULTADOS ', error);
    }
}

function* addEnvioResultados({ payload }: PayloadAction<_EnvioResultadosRequest>) {
    try {
        const response: _ResponseApi<_EnvioResultadosResponse> = yield call(
            envioResultadosRequest.add,
            payload,
        );
        if (response.success) {
            const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);

            yield put(
                actions.administracion.catalogos.envioResultadosActions.getSearchEnvioResultados({
                    busqueda: '',
                    page: currentPage,
                    pageSize: pageSize,
                }),
            );
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Envio de resultados agregado correctamente',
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
        console.log('ERROR ADD ENVIO RESULTADOS ', error);
    }
}

function* updateEnvioResultados({
    payload,
}: PayloadAction<_UpdateRequestCatalog<_SchemaEnvioResultados>>) {
    try {
        const { currentPage, pageSize }: _PaginationInfo = yield select(paginationEnvios);
        const response: _ResponseApi<_EnvioResultadosResponse> = yield call(
            envioResultadosRequest.update,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.envioResultadosActions.getSearchEnvioResultados({
                    busqueda: '',
                    page: currentPage,
                    pageSize: pageSize,
                }),
            );
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Envio de resultados actualizado correctamente',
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
        console.log('ERROR UPDATE ENVIO RESULTADOS ', error);
    }
}

function* deleteEnvioResultados({ payload }: PayloadAction<number>) {
    try {
        const { currentPage, pageSize }: _PaginationInfo = yield select(paginationEnvios);
        const response: _ResponseApi<_EnvioResultadosResponse> = yield call(
            envioResultadosRequest.delete,
            payload,
        );
        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Envio de resultados eliminado correctamente',
                    type: 'success',
                }),
            );
            yield put(
                actions.administracion.catalogos.envioResultadosActions.getSearchEnvioResultados({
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
        console.log('ERROR DELETE RESULTADOS ', error);
    }
}

function* setUpdatetOrderColumns({ payload }: PayloadAction<_OrderColumnsRequest[]>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            envioResultadosRequest.updatePreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Preferencias actualizadas correctamente',
                    type: 'success',
                }),
            );
            yield put(
                actions.administracion.catalogos.envioResultadosActions.getOrderColumns(
                    payload[0].vistaId,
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
        console.log('ERROR UPDATE PREFERENCES ENVIO RESULTADOS ', error);
    }
}

function* getSearchOrdenesForEnvio({ payload }: PayloadAction<_RequestOrdenesMultiples>) {
    try {
        const { currentPage, pageSize }: _PaginationInfo = yield select(paginationOrdenes);

        const response: _ResponseApi<_ResponseApiData<_OrdenesMultiplesResponse>> = yield call(
            ordenesMultiplesRequest.getOrdenesMultiplesByCreateResultadosEnviados,
            {
                ...payload,
                page: currentPage || 1,
                pageSize: pageSize || 10,
            },
        );

        if (response.success) {
            const updatedOrdenesMultiples: _EnvioResultadosSelection[] = yield select(
                (state: RootState) =>
                    state.administracion.catalogos.envioResultadosReducer.updatedOrdenesMultiples,
            );

            const selectedOrdenIds = new Set(updatedOrdenesMultiples.map((item) => item.id));

            yield put(
                actions.administracion.catalogos.envioResultadosActions.getOrderColumnsOrdenes(
                    response.data.metadata.vista.id,
                ),
            );

            yield put(
                actions.administracion.catalogos.envioResultadosActions.setSearchOrdenes(
                    ordenesMultiplesMapper.fromApi({
                        data: {
                            info: response.data.data.info,
                            results: response.data.data.results.map((item) => ({
                                ...item,
                                checked: selectedOrdenIds.has(item.ordenId),
                            })),
                        },
                        metadata: response.data.metadata,
                    }),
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
        console.log('ERROR EN SEARCH ORDENES PARA ENVÍO ', error);
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Error al buscar órdenes',
                type: 'error',
            }),
        );
    }
}

function* getPreferencesOrdenes({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            envioResultadosRequest.getPreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.envioResultadosActions.setOrderColumnsOrdenes(
                    envioResultadosMapper.fromApiOrderColumns(response.data),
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
        console.log('ERROR ORDERCOLUMNS ORDENES EN ENVÍO ', error);
    }
}

function* getSearchResultadoDetalles({ payload }: PayloadAction<{ envioId: number }>) {
    try {
        const { currentPage, pageSize }: _PaginationInfo = yield select(paginationDetalles);
        const response: _ResponseApi<_ResponseApiData<_OrdenesMultiplesResponse>> = yield call(
            ordenesMultiplesRequest.getSearchEnvioDetalles,
            {
                page: currentPage || 1,
                pageSize: pageSize || 10,
                envioId: payload.envioId,
                queryNameEnvioFk: 'EnvioResultadosFk',
            },
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.envioResultadosActions.setSearchResultadoDetalles(
                    ordenesMultiplesMapper.fromApi({
                        data: {
                            info: response.data.data.info,
                            results: response.data.data.results.map((item) => ({
                                ...item,
                                checked: false,
                            })),
                        },
                        metadata: response.data.metadata,
                    }),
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
        console.log('ERROR EN SEARCH DETALLES DE RESULTADOS PARA ENVÍO ', error);
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Error al buscar detalles de resultados',
                type: 'error',
            }),
        );
    }
}

function* updateOrdenesResultados({
    payload,
}: PayloadAction<{ ordensToSend: _EnvioResultadosSelection[] }>) {
    try {
        const arrayIds = payload.ordensToSend.map((item) => item.id);

        const response: _ResponseApi<_EnvioResultadosUpdateOrdenResponse> = yield call(
            envioResultadosRequest.updateOrdenesResultados,
            { ordensToSend: arrayIds },
        );

        if (response.success) {
            const warnings: _WarningContainer[] = [];

            if (response.data.warning?.hasWarnings) {
                warnings.push(response.data.warning);
            }

            response.data.actualizacionesPorUnidad.forEach((actualizacion) => {
                if (actualizacion.resultados.some((resultado) => resultado.warning?.hasWarnings)) {
                    warnings.push(
                        ...(actualizacion.resultados
                            .filter((resultado) => resultado.warning?.hasWarnings)
                            .map((resultado) => resultado.warning) as _WarningContainer[]),
                    );
                }
            });

            if (warnings.length > 0) {
                yield put(actions.general.setWarnings(warnings));
                yield put(actions.general.setShowWarningsModal(true));
            } else {
                yield put(
                    actions.general.setToast({
                        id: Date.now(),
                        message: 'Órdenes resultados creadas y enviadas correctamente',
                        type: 'success',
                    }),
                );
            }
        }
    } catch (error) {
        console.log('ERROR UPDATE ORDENES RESULTADOS ', error);
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Error al actualizar órdenes de resultados',
                type: 'error',
            }),
        );
    }
}

export function* watchEnvioResultadosSagas() {
    yield takeLatest(
        actions.administracion.catalogos.envioResultadosActions.getCatalogDependencies.type,
        getCatalogDependencies(
            actions.administracion.catalogos.envioResultadosActions.setCatalogDependencies,
        ),
    );
    yield takeLatest(
        actions.administracion.catalogos.envioResultadosActions.getCatalogDependenciesValidation
            .type,
        getCatalogDependenciesValidation(
            actions.administracion.catalogos.envioResultadosActions
                .setCatalogDependenciesValidation,
        ),
    );
    yield takeLatest(
        actions.administracion.catalogos.envioResultadosActions.getCatalogs.type,
        getCatalogs,
    );
    yield takeLatest(
        actions.administracion.catalogos.envioResultadosActions.getOrderColumns.type,
        getPreferences,
    );
    yield takeLatest(
        actions.administracion.catalogos.envioResultadosActions.setUpdatetOrderColumns.type,
        setUpdatetOrderColumns,
    );
    yield takeLatest(
        actions.administracion.catalogos.envioResultadosActions.getSearchEnvioResultados.type,
        getSearchEnvioResultados,
    );
    yield takeLatest(
        actions.administracion.catalogos.envioResultadosActions.addEnvioResultados.type,
        addEnvioResultados,
    );
    yield takeLatest(
        actions.administracion.catalogos.envioResultadosActions.updateEnvioResultados.type,
        updateEnvioResultados,
    );
    yield takeLatest(
        actions.administracion.catalogos.envioResultadosActions.deleteEnvioResultados.type,
        deleteEnvioResultados,
    );
    yield takeLatest(
        actions.administracion.catalogos.envioResultadosActions.getSearchOrdenes.type,
        getSearchOrdenesForEnvio,
    );
    yield takeLatest(
        actions.administracion.catalogos.envioResultadosActions.getOrderColumnsOrdenes.type,
        getPreferencesOrdenes,
    );
    yield takeLatest(
        actions.administracion.catalogos.envioResultadosActions.getSearchResultadoDetalles.type,
        getSearchResultadoDetalles,
    );
    yield takeLatest(
        actions.administracion.catalogos.envioResultadosActions.updateOrdenesResultados.type,
        updateOrdenesResultados,
    );
}
