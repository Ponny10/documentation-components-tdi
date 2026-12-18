import { call, put, select, takeLatest } from 'redux-saga/effects';
import type { PayloadAction } from '@reduxjs/toolkit';

import { actions } from 'store/slices';
import type { RootState } from 'store/index';
import { religionesRequest } from './religionesRequest';
import type { _Religion, _ReligionResponse } from 'models/administracion/catalogos/religiones';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import { religionMapper } from './religionMapper';
import type { _SchemaReligion } from 'pages/administracion/catalogos/religiones/schemaReligiones';
import { apiCall } from 'src/utils/sagaUtils';

const pagination = (state: RootState) =>
    state.administracion.catalogos.religionesReducer.response.data.info;

function* getPreferences({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            religionesRequest.getPreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.religionActions.setOrderColumns(
                    religionMapper.fromApiOrderColumns(response.data),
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
        console.log('ERROR ORDERCOLUMNS RELIGION ', error);
    }
}

function* getSearchReligion({ payload }: PayloadAction<_RequestParamsSearch>) {
    try {
        const response: _ResponseApi<_ResponseApiData<_ReligionResponse>> = yield call(
            religionesRequest.search,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.religionActions.getOrderColumns(
                    response.data.metadata.vista.id,
                ),
            );
            yield put(
                actions.administracion.catalogos.religionActions.setSearchReligiones(
                    religionMapper.fromApi(response.data),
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
        console.log('ERROR EN SEARCH RELIGION ', error);
    }
}

function* addReligion({ payload }: PayloadAction<_SchemaReligion>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_ReligionResponse> | null = yield* apiCall(
        religionesRequest.add,
        religionMapper.toApi(payload),
    );
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Religión agregado correctamente.',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.religionActions.getSearchReligiones({
                busqueda: '',
                page: currentPage,
                pageSize: pageSize,
            }),
        );
    }
}

function* updatedReligion({ payload }: PayloadAction<_UpdateRequestCatalog<_SchemaReligion>>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_ReligionResponse> | null = yield* apiCall(
        religionesRequest.update,
        {
            catalogItemId: payload.catalogItemId,
            ...religionMapper.toApi(payload),
        },
    );
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Religión actualizado correctamente.',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.religionActions.getSearchReligiones({
                busqueda: '',
                page: currentPage,
                pageSize: pageSize,
            }),
        );
    }
}

function* deleteReligion({ payload }: PayloadAction<number>) {
    try {
        const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
        const response: _ResponseApi<_ReligionResponse> = yield call(
            religionesRequest.delete,
            payload,
        );
        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Religión eliminado correctamente.',
                    type: 'success',
                }),
            );
            yield put(
                actions.administracion.catalogos.religionActions.getSearchReligiones({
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
        console.log('FALLO AL ELIMINAR RELIGION ', error);
    }
}

function* setUpdatetOrderColumns({ payload }: PayloadAction<_OrderColumnsRequest[]>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            religionesRequest.updatePreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.religionActions.getOrderColumns(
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
        console.log('ERROR ACTUALIZAR PREFERENCIAS RELIGION', error);
    }
}

export function* watchReligionSagas() {
    yield takeLatest(
        actions.administracion.catalogos.religionActions.getOrderColumns.type,
        getPreferences,
    );
    yield takeLatest(
        actions.administracion.catalogos.religionActions.getSearchReligiones.type,
        getSearchReligion,
    );
    yield takeLatest(
        actions.administracion.catalogos.religionActions.addReligion.type,
        addReligion,
    );
    yield takeLatest(
        actions.administracion.catalogos.religionActions.updateReligion.type,
        updatedReligion,
    );
    yield takeLatest(
        actions.administracion.catalogos.religionActions.deleteReligion.type,
        deleteReligion,
    );
    yield takeLatest(
        actions.administracion.catalogos.religionActions.setUpdatetOrderColumns.type,
        setUpdatetOrderColumns,
    );
}
