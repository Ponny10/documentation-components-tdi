import type { PayloadAction } from '@reduxjs/toolkit';
import { put, select, takeLatest } from 'redux-saga/effects';

import { actions } from 'store/slices';
import { donadorMapper } from './donadorMapper';
import { donadorRequest } from './donadorRequest';
import type {
    _AltaDonador,
    _Donador,
    _DonadorResponse,
    _EdicionDonador,
} from 'models/administracion/catalogos/donador';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import type { _SchemaDonador } from 'pages/administracion/catalogos/donador/schemaDonador';
import type { RootState } from 'store/index';
import { apiCall } from 'src/utils/sagaUtils';
import {
    getCatalogDependencies,
    getCatalogDependenciesValidation,
    getCatalogs,
} from '../baseCatalog/sagaCatalog';

const pagination = (state: RootState) =>
    state.administracion.catalogos.donadorReducer.response.data.info;

function* getPreferences({ payload }: PayloadAction<number>) {
    const response: _ResponseApi<_OrderColumnsResponse[]> | null = yield* apiCall(
        donadorRequest.getPreferences,
        payload,
    );
    if (response) {
        yield put(
            actions.administracion.catalogos.donadorActions.setOrderColumns(
                donadorMapper.fromApiOrderColumns(response.data),
            ),
        );
    }
}

function* setUpdatetOrderColumns({ payload }: PayloadAction<_OrderColumnsRequest[]>) {
    const response: _ResponseApi<_OrderColumnsResponse[]> | null = yield* apiCall(
        donadorRequest.updatePreferences,
        payload,
    );
    if (response) {
        yield put(
            actions.administracion.catalogos.donadorActions.getOrderColumns(payload[0].vistaId),
        );
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Preferencias de columnas actualizadas',
                type: 'success',
            }),
        );
    }
}

function* getSearchDonador({ payload }: PayloadAction<_RequestParamsSearch>) {
    const response: _ResponseApi<_ResponseApiData<_DonadorResponse>> | null = yield* apiCall(
        donadorRequest.search,
        payload,
    );
    if (response) {
        yield put(
            actions.administracion.catalogos.donadorActions.getOrderColumns(
                response.data.metadata.vista.id,
            ),
        );
        yield put(
            actions.administracion.catalogos.donadorActions.setSearchDonador(
                donadorMapper.fromApi(response.data),
            ),
        );
    }
}

function* addDonador({ payload }: PayloadAction<_AltaDonador<_SchemaDonador>>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const { fingerPrintsBase64Array, donador } = yield select(
        (state: RootState) => state.dashboard.ingreso.donadorBlobIngreso,
    );
    const response: _ResponseApi<_DonadorResponse> | null = yield* apiCall(
        donadorRequest.add,
        payload,
    );
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Donador agregado correctamente',
                type: 'success',
            }),
        );
        if (fingerPrintsBase64Array.length > 0 || donador.fotoDonador) {
            yield put(
                actions.dashboard.ingreso.donadorBlobIngreso.createOrUpdateDonadorBlob({
                    donadorFk: response.data?.donadorId,
                    dedoFk: donador.dedoFk ?? undefined,
                    datos: fingerPrintsBase64Array ?? undefined,
                    imagen: donador.fotoDonador ?? undefined,
                    donadorFotoId: donador.donadorFotoId,
                }),
            );
        }
        yield put(
            actions.administracion.catalogos.donadorActions.getSearchDonador({
                busqueda: '',
                page: currentPage,
                pageSize,
            }),
        );
    }
}

function* updateDonador({ payload }: PayloadAction<_EdicionDonador<_SchemaDonador>>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const { fingerPrintsBase64Array, donador } = yield select(
        (state: RootState) => state.dashboard.ingreso.donadorBlobIngreso,
    );
    console.log(fingerPrintsBase64Array, donador);
    const response: _ResponseApi<_DonadorResponse> | null = yield* apiCall(
        donadorRequest.update,
        payload,
    );
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Donador actualizado correctamente',
                type: 'success',
            }),
        );
        console.log(fingerPrintsBase64Array, donador);
        if (fingerPrintsBase64Array.length > 0 || donador.fotoDonador) {
            yield put(
                actions.dashboard.ingreso.donadorBlobIngreso.createOrUpdateDonadorBlob({
                    donadorFk: payload.catalogItemId,
                    dedoFk: donador.dedoFk ?? undefined,
                    datos: fingerPrintsBase64Array ?? undefined,
                    imagen: donador.fotoDonador ?? undefined,
                    donadorFotoId: donador.donadorFotoId,
                }),
            );
        }
        yield put(
            actions.administracion.catalogos.donadorActions.getSearchDonador({
                busqueda: '',
                page: currentPage,
                pageSize,
            }),
        );
    }
}

function* deleteDonador({ payload }: PayloadAction<number>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_DonadorResponse> | null = yield* apiCall(
        donadorRequest.delete,
        payload,
    );
    if (response) {
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Donador eliminado correctamente',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.donadorActions.getSearchDonador({
                busqueda: '',
                page: currentPage,
                pageSize,
            }),
        );
    }
}

export function* watchDonadorSagas() {
    yield takeLatest(
        actions.administracion.catalogos.donadorActions.getCatalogDependencies.type,
        getCatalogDependencies(
            actions.administracion.catalogos.donadorActions.setCatalogDependencies,
        ),
    );
    yield takeLatest(
        actions.administracion.catalogos.donadorActions.getCatalogDependenciesValidation.type,
        getCatalogDependenciesValidation(
            actions.administracion.catalogos.donadorActions.setCatalogDependenciesValidation,
        ),
    );
    yield takeLatest(actions.administracion.catalogos.donadorActions.getCatalogs.type, getCatalogs);
    yield takeLatest(
        actions.administracion.catalogos.donadorActions.getOrderColumns.type,
        getPreferences,
    );
    yield takeLatest(
        actions.administracion.catalogos.donadorActions.setUpdatetOrderColumns.type,
        setUpdatetOrderColumns,
    );
    yield takeLatest(
        actions.administracion.catalogos.donadorActions.getSearchDonador.type,
        getSearchDonador,
    );
    yield takeLatest(actions.administracion.catalogos.donadorActions.addDonador.type, addDonador);
    yield takeLatest(
        actions.administracion.catalogos.donadorActions.updateDonador.type,
        updateDonador,
    );
    yield takeLatest(
        actions.administracion.catalogos.donadorActions.deleteDonador.type,
        deleteDonador,
    );
}
