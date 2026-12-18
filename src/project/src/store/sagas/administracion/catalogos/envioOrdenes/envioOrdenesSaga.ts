import { call, put, select, takeLatest } from 'redux-saga/effects';
import type { PayloadAction } from '@reduxjs/toolkit';

import { actions } from 'store/slices';
import type { RootState } from 'store/index';
import { envioOrdenesRequest } from './envioOrdenesRequest';
import type {
    _CreateAndSendOrdenResponse,
    _EnvioOrdenes,
    _EnvioOrdenesRequest,
    _EnvioOrdenesResponse,
    _EnvioOrdenesSelection,
    _RequestOrdenesMultiplesEnvios,
} from 'models/administracion/catalogos/envioOrdenes';
import type { _SchemaEnvioOrdenes } from 'pages/administracion/catalogos/envioOrdenes/schemaEnvioOrdenes';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import { envioOrdenesMapper } from './envioOrdenesMapper';
import {
    getCatalogDependencies,
    getCatalogDependenciesValidation,
    getCatalogs,
} from '../baseCatalog/sagaCatalog';
import type {
    _OrdenesMultiplesResponse,
    _RequestOrdenesMultiples,
    _RequestOrdenesMultiplesByEnvios,
} from 'models/laboratorio/ordenesMultiples';
import { ordenesMultiplesRequest } from 'store/sagas/laboratorio/ordenesMultiples/ordenesMultiplesRequest';
import { ordenesMultiplesMapper } from 'store/sagas/laboratorio/ordenesMultiples/ordenesMultiplesMapper';

const paginationEnvios = (state: RootState) =>
    state.administracion.catalogos.envioOrdenesReducer.responseEnvios.data.info;

const paginationOrdenes = (state: RootState) =>
    state.administracion.catalogos.envioOrdenesReducer.response.data.info;

const paginationDetalles = (state: RootState) =>
    state.administracion.catalogos.envioOrdenesReducer.responseDetalles.data.info;

function* getPreferences({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            envioOrdenesRequest.getPreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.envioOrdenesActions.setOrderColumns(
                    envioOrdenesMapper.fromApiOrderColumns(response.data),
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
        console.log('ERROR ORDERCOLUMNS ENVIO ORDENES ', error);
    }
}

function* getSearchEnvioOrdenes({ payload }: PayloadAction<_RequestParamsSearch>) {
    try {
        const response: _ResponseApi<_ResponseApiData<_EnvioOrdenesResponse>> = yield call(
            envioOrdenesRequest.search,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.envioOrdenesActions.getOrderColumns(
                    response.data.metadata.vista.id,
                ),
            );
            yield put(
                actions.administracion.catalogos.envioOrdenesActions.setSearchEnvioOrdenes(
                    envioOrdenesMapper.fromApi(response.data),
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
        console.log('ERROR SEARCH ENVIO ORDENES ', error);
    }
}

function* addEnvioOrdenes({ payload }: PayloadAction<_EnvioOrdenesRequest>) {
    try {
        const response: _ResponseApi<_EnvioOrdenesResponse> = yield call(
            envioOrdenesRequest.add,
            payload,
        );
        if (response.success) {
            const { currentPage, pageSize }: _PaginationInfo = yield select(paginationEnvios);

            yield put(
                actions.administracion.catalogos.envioOrdenesActions.getSearchEnvioOrdenes({
                    busqueda: '',
                    page: currentPage,
                    pageSize: pageSize,
                }),
            );
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Envio de ordenes agregado correctamente',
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
        console.log('ERROR ADD ENVIO ORDENES ', error);
    }
}

function* updateEnvioOrdenes({
    payload,
}: PayloadAction<_UpdateRequestCatalog<_SchemaEnvioOrdenes>>) {
    try {
        const response: _ResponseApi<_EnvioOrdenesResponse> = yield call(
            envioOrdenesRequest.update,
            payload,
        );
        if (response.success) {
            const { currentPage, pageSize }: _PaginationInfo = yield select(paginationEnvios);

            yield put(
                actions.administracion.catalogos.envioOrdenesActions.getSearchEnvioOrdenes({
                    busqueda: '',
                    page: currentPage,
                    pageSize: pageSize,
                }),
            );
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Envio de ordenes actualizado correctamente',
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
        console.log('ERROR UPDATE ENVIO ORDENES ', error);
    }
}

function* deleteEnvioOrdenes({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_EnvioOrdenesResponse> = yield call(
            envioOrdenesRequest.delete,
            payload,
        );
        if (response.success) {
            const { currentPage, pageSize }: _PaginationInfo = yield select(paginationEnvios);

            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Envio de ordenes eliminado correctamente',
                    type: 'success',
                }),
            );
            yield put(
                actions.administracion.catalogos.envioOrdenesActions.getSearchEnvioOrdenes({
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
        console.log('ERROR DELETE ORDENES ', error);
    }
}

function* setUpdatetOrderColumns({ payload }: PayloadAction<_OrderColumnsRequest[]>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            envioOrdenesRequest.updatePreferences,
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
                actions.administracion.catalogos.envioOrdenesActions.getOrderColumns(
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
        console.log('ERROR UPDATE PREFERENCES ENVIO ORDENES ', error);
    }
}

function* getSearchOrdenesForEnvio({ payload }: PayloadAction<_RequestOrdenesMultiplesEnvios>) {
    try {
        const { currentPage, pageSize }: _PaginationInfo = yield select(paginationOrdenes);

        const response: _ResponseApi<_ResponseApiData<_OrdenesMultiplesResponse>> = yield call(
            ordenesMultiplesRequest.getOrdenesMultiplesByCreateOrdenesEnviadas,
            {
                ...payload,
                page: currentPage || 1,
                pageSize: pageSize || 10,
            },
        );

        if (response.success) {
            const updatedOrdenesMultiples: _EnvioOrdenesSelection[] = yield select(
                (state: RootState) =>
                    state.administracion.catalogos.envioOrdenesReducer.updatedOrdenesMultiples,
            );

            const selectedOrdenIds = new Set(updatedOrdenesMultiples.map((item) => item.ordenFk));

            yield put(
                actions.administracion.catalogos.envioOrdenesActions.getOrderColumnsOrdenes(
                    response.data.metadata.vista.id,
                ),
            );

            yield put(
                actions.administracion.catalogos.envioOrdenesActions.setSearchOrdenes(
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
            envioOrdenesRequest.getPreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.envioOrdenesActions.setOrderColumnsOrdenes(
                    envioOrdenesMapper.fromApiOrderColumns(response.data),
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

function* getSearchEnvioOrdenDetalles({
    payload,
}: PayloadAction<_RequestOrdenesMultiplesByEnvios>) {
    try {
        const { currentPage, pageSize }: _PaginationInfo = yield select(paginationDetalles);
        const response: _ResponseApi<_ResponseApiData<_OrdenesMultiplesResponse>> = yield call(
            ordenesMultiplesRequest.getSearchEnvioDetalles,
            {
                page: currentPage || 1,
                pageSize: pageSize || 10,
                envioId: payload.envioId,
                queryNameEnvioFk: 'EnvioOrdenFk',
            },
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.envioOrdenesActions.setSearchOrdenesDetalles(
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

function* createAndSendOrden({
    payload,
}: PayloadAction<{ unidadMedicaId: number; ordensToSend: _EnvioOrdenesSelection[] }>) {
    try {
        const response: _ResponseApi<_CreateAndSendOrdenResponse> = yield call(
            envioOrdenesRequest.createAndSendOrden as any,
            {
                unidadMedicaId: payload.unidadMedicaId,
                detalles: payload.ordensToSend.map((item) => ({ ordenFk: item.ordenFk })),
            },
        );
        if (response.success) {
            if (response.data.warning?.warnings) {
                yield put(
                    actions.general.setWarningsModalSections([
                        {
                            title: 'Órdenes insertadas',
                            items: response.data.ordenesInsertadas,
                            type: 'list',
                        },
                    ]),
                );
                yield put(
                    actions.general.setWarnings(
                        response.data.warning ? [response.data.warning] : [],
                    ),
                );
                yield put(actions.general.setShowWarningsModal(!!response.data.warning));
            } else {
                yield put(
                    actions.general.setToast({
                        id: Date.now(),
                        message: 'Órdenes creadas y enviadas correctamente',
                        type: 'success',
                    }),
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
        console.log('ERROR AL CREAR Y ENVIAR ÓRDENES ', error);
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Error al crear y enviar órdenes',
                type: 'error',
            }),
        );
    }
}

export function* watchEnvioOrdenesSagas() {
    yield takeLatest(
        actions.administracion.catalogos.envioOrdenesActions.getCatalogDependencies.type,
        getCatalogDependencies(
            actions.administracion.catalogos.envioOrdenesActions.setCatalogDependencies,
        ),
    );
    yield takeLatest(
        actions.administracion.catalogos.envioOrdenesActions.getCatalogDependenciesValidation.type,
        getCatalogDependenciesValidation(
            actions.administracion.catalogos.envioOrdenesActions.setCatalogDependenciesValidation,
        ),
    );
    yield takeLatest(
        actions.administracion.catalogos.envioOrdenesActions.getCatalogs.type,
        getCatalogs,
    );
    yield takeLatest(
        actions.administracion.catalogos.envioOrdenesActions.getOrderColumns.type,
        getPreferences,
    );
    yield takeLatest(
        actions.administracion.catalogos.envioOrdenesActions.setUpdatetOrderColumns.type,
        setUpdatetOrderColumns,
    );
    yield takeLatest(
        actions.administracion.catalogos.envioOrdenesActions.getSearchEnvioOrdenes.type,
        getSearchEnvioOrdenes,
    );
    yield takeLatest(
        actions.administracion.catalogos.envioOrdenesActions.addEnvioOrdenes.type,
        addEnvioOrdenes,
    );
    yield takeLatest(
        actions.administracion.catalogos.envioOrdenesActions.updateEnvioOrdenes.type,
        updateEnvioOrdenes,
    );
    yield takeLatest(
        actions.administracion.catalogos.envioOrdenesActions.deleteEnvioOrdenes.type,
        deleteEnvioOrdenes,
    );
    yield takeLatest(
        actions.administracion.catalogos.envioOrdenesActions.getSearchOrdenes.type,
        getSearchOrdenesForEnvio,
    );
    yield takeLatest(
        actions.administracion.catalogos.envioOrdenesActions.getOrderColumnsOrdenes.type,
        getPreferencesOrdenes,
    );
    yield takeLatest(
        actions.administracion.catalogos.envioOrdenesActions.getSearchOrdenesDetalles.type,
        getSearchEnvioOrdenDetalles,
    );
    yield takeLatest(
        actions.administracion.catalogos.envioOrdenesActions.createAndSendOrden.type,
        createAndSendOrden,
    );
}
