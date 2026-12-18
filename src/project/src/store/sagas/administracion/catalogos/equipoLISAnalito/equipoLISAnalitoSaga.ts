import { call, put, select, takeLatest } from 'redux-saga/effects';
import type { PayloadAction } from '@reduxjs/toolkit';

import { actions } from 'store/slices';
import type { RootState } from 'store/index';
import { equipoLISAnalitoMapper } from './equipoLISAnalitoMapper';
import { equipoLISAnalitoRequest } from './equipoLISAnalitoRequest';
import {
    getCatalogDependencies,
    getCatalogDependenciesValidation,
    getCatalogs,
} from '../baseCatalog/sagaCatalog';
import type {
    _EquipoLISAnalito,
    _EquipoLISAnalitoResponse,
} from 'models/administracion/catalogos/equipoLISAnalito';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import type { _SchemaEquipoLISAnalito } from 'pages/administracion/catalogos/equipoLISAnalito/schemaEquipoLISAnalito';
import { apiCall } from 'src/utils/sagaUtils';

const pagination = (state: RootState) =>
    state.administracion.catalogos.equipoParametroReducer.response.data.info;

function* getPreferences({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            equipoLISAnalitoRequest.getPreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.equipoLISAnalitoActions.setOrderColumns(
                    equipoLISAnalitoMapper.fromApiOrderColumns(response.data),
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
        console.log('ERROR ORDERCOLUMNS EQUIPO LIS ', error);
    }
}

function* getSearchEquipoLISAnalito({ payload }: PayloadAction<_RequestParamsSearch>) {
    try {
        const response: _ResponseApi<_ResponseApiData<_EquipoLISAnalitoResponse>> = yield call(
            equipoLISAnalitoRequest.search,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.equipoLISAnalitoActions.getOrderColumns(
                    response.data.metadata.vista.id,
                ),
            );
            yield put(
                actions.administracion.catalogos.equipoLISAnalitoActions.setSearchEquipoLISAnalito(
                    equipoLISAnalitoMapper.fromApi(response.data),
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
        console.log('ERROR EN SEARCH EQUIPO LIS ', error);
    }
}

function* addEquipoLISAnalito({ payload }: PayloadAction<_SchemaEquipoLISAnalito>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_EquipoLISAnalitoResponse> | null = yield* apiCall(
        equipoLISAnalitoRequest.add,
        equipoLISAnalitoMapper.toApi(payload),
    );
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Equipo LIS agregado correctamente.',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.equipoLISAnalitoActions.getSearchEquipoLISAnalito({
                busqueda: '',
                page: currentPage,
                pageSize: pageSize,
            }),
        );
    }
}

function* updateEquipoLISAnalito({
    payload,
}: PayloadAction<_UpdateRequestCatalog<_SchemaEquipoLISAnalito>>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_EquipoLISAnalitoResponse> | null = yield* apiCall(
        equipoLISAnalitoRequest.update,
        {
            catalogItemId: payload.catalogItemId,
            ...equipoLISAnalitoMapper.toApi(payload),
        },
    );
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Equipo LIS actualizado correctamente.',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.equipoLISAnalitoActions.getSearchEquipoLISAnalito({
                busqueda: '',
                page: currentPage,
                pageSize: pageSize,
            }),
        );
    }
}

function* deleteEquipoLISAnalito({ payload }: PayloadAction<number>) {
    try {
        const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
        const response: _ResponseApi<_EquipoLISAnalitoResponse> = yield call(
            equipoLISAnalitoRequest.delete,
            payload,
        );
        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Equipo LIS eliminado correctamente.',
                    type: 'success',
                }),
            );
            yield put(
                actions.administracion.catalogos.equipoLISAnalitoActions.getSearchEquipoLISAnalito({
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
        console.log('FALLO AL ELIMINAR EQUIPO LIS ', error);
    }
}

function* setUpdatetOrderColumns({ payload }: PayloadAction<_OrderColumnsRequest[]>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            equipoLISAnalitoRequest.updatePreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.equipoLISAnalitoActions.getOrderColumns(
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

export function* watchEquipoLISAnalitoSagas() {
    yield takeLatest(
        actions.administracion.catalogos.equipoLISAnalitoActions.getCatalogDependencies.type,
        getCatalogDependencies(
            actions.administracion.catalogos.equipoLISAnalitoActions.setCatalogDependencies,
        ),
    );
    yield takeLatest(
        actions.administracion.catalogos.equipoLISAnalitoActions.getCatalogDependenciesValidation
            .type,
        getCatalogDependenciesValidation(
            actions.administracion.catalogos.equipoLISAnalitoActions
                .setCatalogDependenciesValidation,
        ),
    );
    yield takeLatest(
        actions.administracion.catalogos.equipoLISAnalitoActions.getCatalogs.type,
        getCatalogs,
    );
    yield takeLatest(
        actions.administracion.catalogos.equipoLISAnalitoActions.getOrderColumns.type,
        getPreferences,
    );
    yield takeLatest(
        actions.administracion.catalogos.equipoLISAnalitoActions.getSearchEquipoLISAnalito.type,
        getSearchEquipoLISAnalito,
    );
    yield takeLatest(
        actions.administracion.catalogos.equipoLISAnalitoActions.addEquipoLISAnalito.type,
        addEquipoLISAnalito,
    );
    yield takeLatest(
        actions.administracion.catalogos.equipoLISAnalitoActions.updateEquipoLISAnalito.type,
        updateEquipoLISAnalito,
    );
    yield takeLatest(
        actions.administracion.catalogos.equipoLISAnalitoActions.deleteEquipoLISAnalito.type,
        deleteEquipoLISAnalito,
    );
    yield takeLatest(
        actions.administracion.catalogos.equipoLISAnalitoActions.setUpdatetOrderColumns.type,
        setUpdatetOrderColumns,
    );
}
