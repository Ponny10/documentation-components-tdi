import { call, put, select, takeLatest } from 'redux-saga/effects';
import type { PayloadAction } from '@reduxjs/toolkit';

import { actions } from 'store/slices';
import { configuracionTokenMapper } from './configuracionTokenMapper';
import { configuracionTokenRequest } from './configuracionTokenRequest';

import type {
    _ConfiguracionToken,
    _ConfiguracionTokenResponse,
} from 'models/general/configuracionToken';

import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';

import type { _SchemaConfiguracionToken } from 'pages/dashboard/configuracionToken/schemaConfiguracionToken';
import { apiCall } from 'src/utils/sagaUtils';
import type { RootState } from 'store/index';

const pagination = (state: RootState) => state.configuracionToken.response.data.info;

function* getPreferences({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            configuracionTokenRequest.getPreferences,
            payload,
        );

        if (response.success) {
            yield put(
                actions.configuracionToken.setOrderColumns(
                    configuracionTokenMapper.fromApiOrderColumns(response.data),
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
        console.log('ERROR ORDERCOLUMNS CONFIGURACION TOKEN', error);
    }
}

function* getSearchConfiguracionToken({ payload }: PayloadAction<_RequestParamsSearch>) {
    try {
        const response: _ResponseApi<_ResponseApiData<_ConfiguracionToken>> = yield call(
            configuracionTokenRequest.search,
            payload,
        );

        if (response.success) {
            yield put(actions.configuracionToken.getOrderColumns(response.data.metadata.vista.id));

            yield put(
                actions.configuracionToken.setSearchConfiguracionToken(
                    configuracionTokenMapper.fromApi(response.data),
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
        console.log('ERROR SEARCH CONFIGURACION TOKEN', error);
    }
}

function* addConfiguracionToken({ payload }: PayloadAction<_SchemaConfiguracionToken>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);

    const response: _ResponseApi<_ConfiguracionTokenResponse> | null = yield* apiCall(
        configuracionTokenRequest.add,
        configuracionTokenMapper.toApi(payload),
    );

    if (response) {
        yield put(actions.general.setCatalogStatus('success'));

        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Configuración de token agregada correctamente',
                type: 'success',
            }),
        );

        yield put(
            actions.configuracionToken.getConfiguracionToken({
                busqueda: '',
                page: currentPage,
                pageSize,
            }),
        );
    }
}

function* updateConfiguracionToken({
    payload,
}: PayloadAction<_UpdateRequestCatalog<_SchemaConfiguracionToken>>) {
    console.log(payload);
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);

    const response: _ResponseApi<_ConfiguracionTokenResponse> | null = yield* apiCall(
        configuracionTokenRequest.update,
        {
            ...payload,
            ...configuracionTokenMapper.toApi(payload),
        },
    );

    if (response) {
        yield put(actions.general.setCatalogStatus('success'));

        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Configuración de token actualizada correctamente',
                type: 'success',
            }),
        );

        yield put(
            actions.configuracionToken.getConfiguracionToken({
                busqueda: '',
                page: currentPage,
                pageSize,
            }),
        );
    }
}

function* deleteConfiguracionToken({ payload }: PayloadAction<number>) {
    try {
        const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);

        const response: _ResponseApi<_ConfiguracionToken> = yield call(
            configuracionTokenRequest.delete,
            payload,
        );

        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Configuración de token eliminada correctamente',
                    type: 'success',
                }),
            );

            yield put(
                actions.configuracionToken.getConfiguracionToken({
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
        console.log('ERROR DELETE CONFIGURACION TOKEN', error);

        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Error al eliminar la configuración de token',
                type: 'error',
            }),
        );
    }
}

function* setUpdatetOrderColumns({ payload }: PayloadAction<_OrderColumnsRequest[]>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            configuracionTokenRequest.updatePreferences,
            payload,
        );

        if (response.success) {
            const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);

            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Preferencias actualizadas correctamente',
                    type: 'success',
                }),
            );

            yield put(
                actions.configuracionToken.getConfiguracionToken({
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
        console.log('ERROR UPDATE PREFERENCES', error);

        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Error al actualizar las preferencias',
                type: 'error',
            }),
        );
    }
}

export function* watchConfiguracionTokenSaga() {
    yield takeLatest(actions.configuracionToken.getOrderColumns.type, getPreferences);

    yield takeLatest(
        actions.configuracionToken.getConfiguracionToken.type,
        getSearchConfiguracionToken,
    );

    yield takeLatest(actions.configuracionToken.addConfiguracionToken.type, addConfiguracionToken);

    yield takeLatest(
        actions.configuracionToken.updateConfiguracionToken.type,
        updateConfiguracionToken,
    );

    yield takeLatest(
        actions.configuracionToken.deleteConfiguracionToken.type,
        deleteConfiguracionToken,
    );

    yield takeLatest(
        actions.configuracionToken.setUpdatetOrderColumns.type,
        setUpdatetOrderColumns,
    );
}
