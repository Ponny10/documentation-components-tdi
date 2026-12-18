import { call, put, select, takeLatest } from 'redux-saga/effects';
import type { PayloadAction } from '@reduxjs/toolkit';

import { actions } from 'store/slices';
import { type RootState, logout } from 'store/index';
import { componenteMapper } from './componenteMapper';
import { componenteRequest } from './componenteRequest';
import type {
    _Componente,
    _ComponenteCompatibilidad,
    _ComponenteResponse,
    _DeleteCompatibilidadRequest,
    _RequestCompatibilidad,
} from 'models/administracion/catalogos/componente';
import type { _SchemaComponente } from 'pages/administracion/catalogos/componente/schemaComponente';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import {
    getCatalogDependencies,
    getCatalogDependenciesValidation,
    getCatalogs,
} from '../baseCatalog/sagaCatalog';
import { grupoSanguineoRequest } from '../grupoSanguineo/grupoSanguineoRequest';

const pagination = (state: RootState) =>
    state.administracion.catalogos.componenteReducer.response.data.info;

function* getCompatibilidades({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_ComponenteCompatibilidad[]> = yield call(
            componenteRequest.getCompatibilidades,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.componenteActions.setCompatibilidades(
                    response.data.filter((item) => item.grupoRhDisponenteFk !== 1),
                ),
            );
        }
    } catch (error) {
        console.log('ERROR OBTENER COMPATIBILIDADES', error);
    }
}

function* getGrupoSanguinio() {
    try {
        const response: _ResponseApi<_ItemCatalog[]> = yield call(grupoSanguineoRequest.combo);

        if (response.success) {
            yield put(
                actions.administracion.catalogos.componenteActions.setGrupoSanguinio(response.data),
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
        console.log('ERROR OBTENER COMBO GRUPO RH', error);
    }
}

function* addCompatibilidad({ payload }: PayloadAction<_RequestCompatibilidad>) {
    try {
        const response: _ResponseApi<_ComponenteCompatibilidad> = yield call(
            componenteRequest.addCompatibilidad,
            payload,
        );
        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Compatibilidad agregada correctamente.',
                    type: 'success',
                }),
            );
            yield put(
                actions.administracion.catalogos.componenteActions.getCompatibilidades(
                    payload.componenteFk,
                ),
            );
        }
    } catch (error) {
        console.log('ERROR AGREGAR COMPATIBILIDAD', error);
    }
}

function* deleteCompatibilidad({ payload }: PayloadAction<_DeleteCompatibilidadRequest>) {
    try {
        const response: _ResponseApi<null> = yield call(
            componenteRequest.deleteCompatibilidad,
            payload.id,
        );
        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Compatibilidad eliminada correctamente.',
                    type: 'success',
                }),
            );
            yield put(
                actions.administracion.catalogos.componenteActions.getCompatibilidades(
                    payload.componenteFk,
                ),
            );
        }
    } catch (error) {
        console.log('ERROR ELIMINAR COMPATIBILIDAD', error);
    }
}

function* getPreferences({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            componenteRequest.getPreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.componenteActions.setOrderColumns(
                    componenteMapper.fromApiOrderColumns(response.data),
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
        console.log('ERROR ORDERCOLUMNS COMPONENTES ', error);
        logout();
    }
}
function* getSearchComponente({ payload }: PayloadAction<_RequestParamsSearch>) {
    try {
        const response: _ResponseApi<_ResponseApiData<_ComponenteResponse>> = yield call(
            componenteRequest.search,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.componenteActions.getOrderColumns(
                    response.data.metadata.vista.id,
                ),
            );
            yield put(
                actions.administracion.catalogos.componenteActions.setSearchComponente(
                    componenteMapper.fromApi(response.data),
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
        console.log('ERROR EN SEARCH COMPONENTE ', error);
        logout();
    }
}

function* addComponente({ payload }: PayloadAction<_SchemaComponente>) {
    try {
        const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
        const response: _ResponseApi<_Componente> = yield call(
            componenteRequest.add,
            componenteMapper.toApi(payload),
        );
        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Componente agregado correctamente.',
                    type: 'success',
                }),
            );
            yield put(
                actions.administracion.catalogos.componenteActions.getSearchComponente({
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
        console.log('ERROR AL AGREGAR COMPONENTE');
        logout();
    }
}

function* updateComponente({ payload }: PayloadAction<_UpdateRequestCatalog<_SchemaComponente>>) {
    try {
        const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
        const response: _ResponseApi<_Componente> = yield call(componenteRequest.update, {
            catalogItemId: payload.catalogItemId,
            ...componenteMapper.toApi(payload),
        });
        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Componente actualizado correctamente.',
                    type: 'success',
                }),
            );
            yield put(
                actions.administracion.catalogos.componenteActions.getSearchComponente({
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
        console.log('FALLO AL ACTUALIZAR COMPONENTE ', error);
        logout();
    }
}

function* deleteComponente({ payload }: PayloadAction<number>) {
    try {
        const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
        const response: _ResponseApi<_Componente> = yield call(componenteRequest.delete, payload);
        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Componente eliminado correctamente.',
                    type: 'success',
                }),
            );
            yield put(
                actions.administracion.catalogos.componenteActions.getSearchComponente({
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
        console.log('FALLO AL ELIMINAR COMPONENTE ', error);
        logout();
    }
}
function* setUpdatetOrderColumns({ payload }: PayloadAction<_OrderColumnsRequest[]>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            componenteRequest.updatePreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.componenteActions.getOrderColumns(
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
        logout();
    }
}

export function* watchComponenteSagas() {
    yield takeLatest(
        actions.administracion.catalogos.componenteActions.getGrupoSanguinio.type,
        getGrupoSanguinio,
    );
    yield takeLatest(
        actions.administracion.catalogos.componenteActions.getCatalogDependencies.type,
        getCatalogDependencies(
            actions.administracion.catalogos.componenteActions.setCatalogDependencies,
        ),
    );
    yield takeLatest(
        actions.administracion.catalogos.componenteActions.getCatalogDependenciesValidation.type,
        getCatalogDependenciesValidation(
            actions.administracion.catalogos.componenteActions.setCatalogDependenciesValidation,
        ),
    );
    yield takeLatest(
        actions.administracion.catalogos.componenteActions.getCatalogs.type,
        getCatalogs,
    );
    yield takeLatest(
        actions.administracion.catalogos.componenteActions.getOrderColumns.type,
        getPreferences,
    );
    yield takeLatest(
        actions.administracion.catalogos.componenteActions.getSearchComponente.type,
        getSearchComponente,
    );
    yield takeLatest(
        actions.administracion.catalogos.componenteActions.addComponente.type,
        addComponente,
    );
    yield takeLatest(
        actions.administracion.catalogos.componenteActions.updateComponente.type,
        updateComponente,
    );
    yield takeLatest(
        actions.administracion.catalogos.componenteActions.deleteComponente.type,
        deleteComponente,
    );
    yield takeLatest(
        actions.administracion.catalogos.componenteActions.setUpdatetOrderColumns.type,
        setUpdatetOrderColumns,
    );
    yield takeLatest(
        actions.administracion.catalogos.componenteActions.getCompatibilidades.type,
        getCompatibilidades,
    );
    yield takeLatest(
        actions.administracion.catalogos.componenteActions.addCompatibilidad.type,
        addCompatibilidad,
    );
    yield takeLatest(
        actions.administracion.catalogos.componenteActions.deleteCompatibilidad.type,
        deleteCompatibilidad,
    );
}
