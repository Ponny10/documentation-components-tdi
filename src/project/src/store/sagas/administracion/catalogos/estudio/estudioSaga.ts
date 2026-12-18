import { call, put, select, takeLatest } from 'redux-saga/effects';
import type { PayloadAction } from '@reduxjs/toolkit';

import { actions } from 'store/slices';
import type { RootState } from 'store/index';
import { estudioMapper } from './estudioMapper';
import { estudioRequest } from './estudioRequest';
import type {
    _Estudio,
    _EstudioResponse,
    _ImplicitAnalitoToCreate,
} from 'models/administracion/catalogos/estudio';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import type { _SchemaEstudio } from 'pages/administracion/catalogos/estudio/schemaEstudio';
import {
    getCatalogDependencies,
    getCatalogDependenciesValidation,
    getCatalogs,
} from '../baseCatalog/sagaCatalog';
import type { _AnalitoByIdForEstudio } from 'models/administracion/catalogos/analito';
import { analitoRequest } from '../analito/analitoRequest';

const pagination = (state: RootState) =>
    state.administracion.catalogos.estudioReducer.response.data.info;

function* getPreferences({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            estudioRequest.getPreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.estudioActions.setOrderColumns(
                    estudioMapper.fromApiOrderColumns(response.data),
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
        console.log('ERROR ORDER COLUMNS ESTUDIO ', error);
    }
}

function* getSearchEstudio({ payload }: PayloadAction<_RequestParamsSearch>) {
    try {
        const response: _ResponseApi<_ResponseApiData<_EstudioResponse>> = yield call(
            estudioRequest.search,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.estudioActions.getOrderColumns(
                    response.data.metadata.vista.id,
                ),
            );
            yield put(
                actions.administracion.catalogos.estudioActions.setSearchEstudio(
                    estudioMapper.fromApi(response.data),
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
        console.log('ERROR EN SEARCH ESTUDIO ', error);
    }
}

function* addEstudio({ payload }: PayloadAction<_SchemaEstudio>) {
    try {
        const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
        const response: _ResponseApi<_EstudioResponse> = yield call(estudioRequest.add, payload);
        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Estudio agregado correctamente.',
                    type: 'success',
                }),
            );
            yield put(
                actions.administracion.catalogos.estudioActions.getSearchEstudio({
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
        console.log('ERROR AL AGREGAR ESTUDIO');
    }
}

function* updateEstudio({ payload }: PayloadAction<_UpdateRequestCatalog<_SchemaEstudio>>) {
    try {
        const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
        const response: _ResponseApi<_EstudioResponse> = yield call(estudioRequest.update, payload);
        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Estudio actualizado correctamente.',
                    type: 'success',
                }),
            );
            yield put(
                actions.administracion.catalogos.estudioActions.getSearchEstudio({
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
        console.log('FALLO AL ACTUALIZAR ESTUDIO ', error);
    }
}

function* deleteEstudio({ payload }: PayloadAction<number>) {
    try {
        const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
        const response: _ResponseApi<_EstudioResponse> = yield call(estudioRequest.delete, payload);
        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Estudio eliminado correctamente.',
                    type: 'success',
                }),
            );
            yield put(
                actions.administracion.catalogos.estudioActions.getSearchEstudio({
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
        console.log('FALLO AL ELIMINAR ESTUDIO ', error);
    }
}

function* setUpdatetOrderColumns({ payload }: PayloadAction<_OrderColumnsRequest[]>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            estudioRequest.updatePreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.estadoActions.getOrderColumns(payload[0].vistaId),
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

function* createCompleteEstudio({
    payload,
}: PayloadAction<_SchemaEstudio & { estudioId?: number }>) {
    try {
        const analitosOfEstudio: _AnalitoByIdForEstudio[] = yield select(
            (state: RootState) =>
                state.administracion.catalogos.estudioReducer.analitosOfSelectedEstudio,
        );

        const currentVersion = analitosOfEstudio.reduce<number | null>((latestVersion, analito) => {
            if (typeof analito.noVersion !== 'number') return latestVersion;
            if (latestVersion === null || analito.noVersion > latestVersion) return analito.noVersion;
            return latestVersion;
        }, null);

        const currentVersionAnalitos = analitosOfEstudio.filter((analito) => {
            if (typeof analito.analitosId !== 'number') return true;
            if (currentVersion === null) return true;
            return analito.noVersion === currentVersion;
        });

        const analitosWithRules: _AnalitoByIdForEstudio[] = [];

        for (const analito of currentVersionAnalitos) {
            const needsRulesHydration =
                typeof analito.analitosId === 'number' &&
                (!analito.reglas || analito.reglas.length === 0);

            if (!needsRulesHydration) {
                analitosWithRules.push(analito);
                continue;
            }

            const response: _ResponseApi<_AnalitoByIdForEstudio> = yield call(
                analitoRequest.getById,
                Number(analito.analitosId),
            );

            if (response.success) {
                analitosWithRules.push({
                    ...analito,
                    reglas: response.data.reglas ?? [],
                });
            } else {
                yield put(
                    actions.general.setToast({
                        id: Date.now(),
                        message: response.errors[0].message,
                        type: 'error',
                    }),
                );
                return;
            }
        }

        const mappedPayload = estudioMapper.toApi(payload, analitosWithRules);

        const response: _ResponseApi<_EstudioResponse> = yield call(
            estudioRequest.createComplete,
            mappedPayload,
        );

        if (response.success) {
            const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);

            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Estudio agregado/actualizado correctamente.',
                    type: 'success',
                }),
            );
            yield put(actions.administracion.catalogos.estudioActions.clearEstudioAnalitos());
            yield put(
                actions.administracion.catalogos.estudioActions.getSearchEstudio({
                    busqueda: '',
                    page: currentPage,
                    pageSize: pageSize,
                }),
            );
            yield put(
                actions.administracion.catalogos.estudioActions.clearRemovedAnalitosReglasIds(),
            );
        } else {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: response.errors[0].message ?? 'Error al agregar/actualizar estudio.',
                    type: 'error',
                }),
            );
        }
    } catch (error) {
        console.log('ERROR AL AGREGAR ESTUDIO', error);
    }
}

function* getEstudioAnalitoReglas({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_AnalitoByIdForEstudio> = yield call(
            analitoRequest.getById,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.estudioActions.setSelectedAnalitoReglas({
                    analitoId: payload,
                    reglas: response.data.reglas,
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
        console.log('ERROR AL OBTENER ANALITO POR ID ', error);
    }
}

function* loadAllAnalitosReglasSaga() {
    const analitos: _AnalitoByIdForEstudio[] = yield select(
        (state: RootState) =>
            state.administracion.catalogos.estudioReducer.analitosOfSelectedEstudio,
    );

    for (const analito of analitos) {
        if (analito.analitosId) {
            yield put(
                actions.administracion.catalogos.estudioActions.getSelectedAnalitoReglas(
                    +analito.analitosId,
                ),
            );
        }
    }
}

export function* watchEstudioSagas() {
    yield takeLatest(
        actions.administracion.catalogos.estudioActions.getCatalogDependencies.type,
        getCatalogDependencies(
            actions.administracion.catalogos.estudioActions.setCatalogDependencies,
        ),
    );
    yield takeLatest(
        actions.administracion.catalogos.estudioActions.getCatalogDependenciesValidation.type,
        getCatalogDependenciesValidation(
            actions.administracion.catalogos.estudioActions.setCatalogDependenciesValidation,
        ),
    );
    yield takeLatest(actions.administracion.catalogos.estudioActions.getCatalogs.type, getCatalogs);
    yield takeLatest(
        actions.administracion.catalogos.estudioActions.getOrderColumns.type,
        getPreferences,
    );
    yield takeLatest(
        actions.administracion.catalogos.estudioActions.setUpdatetOrderColumns.type,
        setUpdatetOrderColumns,
    );
    yield takeLatest(
        actions.administracion.catalogos.estudioActions.loadAllAnalitosReglas.type,
        loadAllAnalitosReglasSaga,
    );
    yield takeLatest(
        actions.administracion.catalogos.estudioActions.getSearchEstudio.type,
        getSearchEstudio,
    );
    yield takeLatest(actions.administracion.catalogos.estudioActions.addEstudio.type, addEstudio);
    yield takeLatest(
        actions.administracion.catalogos.estudioActions.updateEstudio.type,
        updateEstudio,
    );
    yield takeLatest(
        actions.administracion.catalogos.estudioActions.deleteEstudio.type,
        deleteEstudio,
    );
    yield takeLatest(
        actions.administracion.catalogos.estudioActions.createCompleteEstudio.type,
        createCompleteEstudio,
    );
    yield takeLatest(
        actions.administracion.catalogos.estudioActions.getSelectedAnalitoReglas.type,
        getEstudioAnalitoReglas,
    );
}
