import { call, put, select, takeLatest } from 'redux-saga/effects';
import type { PayloadAction } from '@reduxjs/toolkit';

import { actions } from 'store/slices';
import type { RootState } from 'store/index';
import { vacacionesUsuarioInternoMapper } from './vacacionesUsuarioInternoMapper';
import { vacacionesUsuarioInternoRequest } from './vacacionesUsuarioInternoRequest';
import type { _VacacionesUsuarioInternoResponse } from 'models/administracion/catalogos/vacacionesUsuarioInterno';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import type { VacacionesUsuarioInternoFormOutput } from 'pages/administracion/catalogos/vacacionesUsuarioInterno/schemaVacacionesUsuarioInterno';
import {
    getCatalogDependencies,
    getCatalogDependenciesValidation,
    getCatalogs,
} from '../baseCatalog/sagaCatalog';
import { apiCall } from 'src/utils/sagaUtils';

const pagination = (state: RootState) =>
    state.administracion.catalogos.vacacionesUsuarioInternoReducer.response.data.info;

function* getPreferences({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            vacacionesUsuarioInternoRequest.getPreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.vacacionesUsuarioInternoActions.setOrderColumns(
                    vacacionesUsuarioInternoMapper.fromApiOrderColumns(response.data),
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
        console.log('ERROR ORDERCOLUMNS VACACIONES USUARIO INTERNO ', error);
    }
}

function* getSearchVacacionesUsuarioInterno({ payload }: PayloadAction<_RequestParamsSearch>) {
    const response: _ResponseApi<_ResponseApiData<_VacacionesUsuarioInternoResponse>> | null =
        yield* apiCall(vacacionesUsuarioInternoRequest.search, payload);
    if (response) {
        yield put(
            actions.administracion.catalogos.vacacionesUsuarioInternoActions.getOrderColumns(
                response.data.metadata.vista.id,
            ),
        );
        yield put(
            actions.administracion.catalogos.vacacionesUsuarioInternoActions.setSearchVacacionesUsuarioInterno(
                vacacionesUsuarioInternoMapper.fromApi(response.data),
            ),
        );
    }
}

function* addVacacionesUsuarioInterno({
    payload,
}: PayloadAction<VacacionesUsuarioInternoFormOutput>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_VacacionesUsuarioInternoResponse> | null = yield* apiCall(
        vacacionesUsuarioInternoRequest.add,
        payload,
    );
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.administracion.catalogos.vacacionesUsuarioInternoActions.getSearchVacacionesUsuarioInterno(
                {
                    busqueda: '',
                    page: currentPage,
                    pageSize,
                },
            ),
        );
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Vacaciones Usuario Interno agregado correctamente.',
                type: 'success',
            }),
        );
    }
}

function* updateVacacionesUsuarioInterno({
    payload,
}: PayloadAction<_UpdateRequestCatalog<VacacionesUsuarioInternoFormOutput>>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_VacacionesUsuarioInternoResponse> | null = yield* apiCall(
        vacacionesUsuarioInternoRequest.update,
        {
            catalogItemId: payload.catalogItemId,
            ...vacacionesUsuarioInternoMapper.toApi(payload),
        },
    );
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.administracion.catalogos.vacacionesUsuarioInternoActions.getSearchVacacionesUsuarioInterno(
                {
                    busqueda: '',
                    page: currentPage,
                    pageSize,
                },
            ),
        );
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Vacaciones Usuario Interno actualizado correctamente.',
                type: 'success',
            }),
        );
    }
}

function* deleteVacacionesUsuarioInterno({ payload }: PayloadAction<number>) {
    try {
        const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
        const response: _ResponseApi<_VacacionesUsuarioInternoResponse> = yield call(
            vacacionesUsuarioInternoRequest.delete,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.vacacionesUsuarioInternoActions.getSearchVacacionesUsuarioInterno(
                    {
                        busqueda: '',
                        page: currentPage,
                        pageSize,
                    },
                ),
            );
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Vacaciones Usuario Interno eliminado correctamente.',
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
        console.log('ERROR DELETE VACACIONES USUARIO INTERNO ', error);
    }
}
function* setUpdatetOrderColumns({ payload }: PayloadAction<_OrderColumnsRequest[]>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            vacacionesUsuarioInternoRequest.updatePreferences,
            payload,
        );
        if (response.success) {
        }
    } catch (error) {
        console.log('ERROR SET PREFERENCES VACACIONES USUARIO INTERNO ', error);
    }
}

export function* watchVacacionesUsuarioInternoSaga() {
    yield takeLatest(
        actions.administracion.catalogos.vacacionesUsuarioInternoActions.getCatalogDependencies
            .type,
        getCatalogDependencies(
            actions.administracion.catalogos.vacacionesUsuarioInternoActions.setCatalogDependencies,
        ),
    );

    yield takeLatest(
        actions.administracion.catalogos.vacacionesUsuarioInternoActions
            .getCatalogDependenciesValidation.type,
        getCatalogDependenciesValidation(
            actions.administracion.catalogos.vacacionesUsuarioInternoActions
                .setCatalogDependenciesValidation,
        ),
    );
    yield takeLatest(
        actions.administracion.catalogos.vacacionesUsuarioInternoActions.getCatalogs.type,
        getCatalogs,
    );
    yield takeLatest(
        actions.administracion.catalogos.vacacionesUsuarioInternoActions.getOrderColumns.type,
        getPreferences,
    );
    yield takeLatest(
        actions.administracion.catalogos.vacacionesUsuarioInternoActions.setUpdatetOrderColumns
            .type,
        setUpdatetOrderColumns,
    );
    yield takeLatest(
        actions.administracion.catalogos.vacacionesUsuarioInternoActions
            .getSearchVacacionesUsuarioInterno.type,
        getSearchVacacionesUsuarioInterno,
    );
    yield takeLatest(
        actions.administracion.catalogos.vacacionesUsuarioInternoActions.addVacacionesUsuarioInterno
            .type,
        addVacacionesUsuarioInterno,
    );
    yield takeLatest(
        actions.administracion.catalogos.vacacionesUsuarioInternoActions
            .updateVacacionesUsuarioInterno.type,
        updateVacacionesUsuarioInterno,
    );
    yield takeLatest(
        actions.administracion.catalogos.vacacionesUsuarioInternoActions
            .deleteVacacionesUsuarioInterno.type,
        deleteVacacionesUsuarioInterno,
    );
}
