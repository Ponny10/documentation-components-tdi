import type { PayloadAction } from '@reduxjs/toolkit';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import { apiCall, withLoading } from 'src/utils/sagaUtils';
import type { RootState } from 'store/index';
import { devolucionComponentesRequest } from './devolucionComponentesRequest';
import { actions } from 'store/slices';
import { devolucionComponentesMapper } from './devolucionComponentesMapper';
import { put, select, takeLatest } from 'redux-saga/effects';
import type {
    _DevolucionComponente,
    _DevolucionComponenteResponse,
    _DevolucionComponentesCreateFragmentacionesRequest,
    _DevolucionComponentesDevolucionesResponse,
} from 'models/bancoDeSangre/devolucionComponentes';
import type { _SchemaDevolucionComponentes } from 'pages/bancoDeSangre/devolucionComponentes/schemaDevolucionComponentes';

const pagination = (state: RootState) =>
    state.bancoDeSangre.devolucionComponentes.response.data.info;

const loadingOf = (key: 'search' | 'create' | 'detail') => (value: boolean) =>
    actions.bancoDeSangre.devolucionComponentes.setLoading({ key, value });

function* getPreferences({ payload }: PayloadAction<number>) {
    const response: _ResponseApi<_OrderColumnsResponse[]> | null = yield* apiCall(
        devolucionComponentesRequest.getPreferences,
        payload,
    );

    if (response) {
        yield put(
            actions.bancoDeSangre.devolucionComponentes.setOrderColumns(
                devolucionComponentesMapper.fromApiOrderColumns(response.data),
            ),
        );
    }
}

function* getSearchDevolucionComponentes({ payload }: PayloadAction<_RequestParamsSearch>) {
    const response: _ResponseApi<_ResponseApiData<_DevolucionComponenteResponse>> | null =
        yield* apiCall(devolucionComponentesRequest.search, payload);

    if (response) {
        yield put(
            actions.bancoDeSangre.devolucionComponentes.getOrderColumns(
                response.data.metadata.vista.id,
            ),
        );
        yield put(
            actions.bancoDeSangre.devolucionComponentes.setSearchDevolucionComponente(
                devolucionComponentesMapper.fromApi(response.data),
            ),
        );
    }
}

function* addDevolucionComponente({ payload }: PayloadAction<_SchemaDevolucionComponentes>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_DevolucionComponenteResponse> | null = yield* apiCall(
        devolucionComponentesRequest.add,
        devolucionComponentesMapper.toApi(payload),
    );
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Devolución agregada correctamente',
                type: 'success',
            }),
        );
        yield put(
            actions.bancoDeSangre.devolucionComponentes.getSearchDevolucionComponente({
                busqueda: '',
                page: currentPage,
                pageSize,
            }),
        );
    }
}

function* updateDevolucionComponente({
    payload,
}: PayloadAction<_UpdateRequestCatalog<_SchemaDevolucionComponentes>>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_DevolucionComponenteResponse> | null = yield* apiCall(
        devolucionComponentesRequest.update,
        payload,
    );
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Devolución actualizada correctamente',
                type: 'success',
            }),
        );
        yield put(
            actions.bancoDeSangre.devolucionComponentes.getSearchDevolucionComponente({
                busqueda: '',
                page: currentPage,
                pageSize,
            }),
        );
    }
}

function* deleteDevolucionComponente({ payload }: PayloadAction<number>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_DevolucionComponenteResponse> | null = yield* apiCall(
        devolucionComponentesRequest.delete,
        payload,
    );
    if (response) {
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Devolución eliminada correctamente',
                type: 'success',
            }),
        );
        yield put(
            actions.bancoDeSangre.devolucionComponentes.getSearchDevolucionComponente({
                busqueda: '',
                page: currentPage,
                pageSize,
            }),
        );
    }
}

function* setUpdateOrderColumns({ payload }: PayloadAction<_OrderColumnsRequest[]>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_OrderColumnsResponse[]> | null = yield* apiCall(
        devolucionComponentesRequest.updatePreferences,
        payload,
    );
    if (response) {
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Preferencias actualizadas correctamente',
                type: 'success',
            }),
        );
        yield put(
            actions.bancoDeSangre.devolucionComponentes.getSearchDevolucionComponente({
                busqueda: '',
                page: currentPage,
                pageSize,
            }),
        );
    }
}

function* createFragmentacionesDevolucionComponente({
    payload,
}: PayloadAction<_DevolucionComponentesCreateFragmentacionesRequest & { onSuccess?: () => void }>) {
    const { onSuccess, ...data } = payload;
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_DevolucionComponente> | null = yield* apiCall(
        devolucionComponentesRequest.createFragmentaciones,
        data,
    );
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Devolución creada correctamente',
                type: 'success',
            }),
        );
        yield put(actions.bancoDeSangre.devolucionComponentes.limpiarFragmentosSeleccionados());
        yield put(
            actions.bancoDeSangre.devolucionComponentes.getSearchDevolucionComponente({
                busqueda: '',
                page: currentPage,
                pageSize,
            }),
        );
        onSuccess?.();
    }
}

function* getDevolucionById({ payload }: PayloadAction<number>) {
    const response: _ResponseApi<_DevolucionComponentesDevolucionesResponse> | null =
        yield* apiCall(devolucionComponentesRequest.getDevolucionesById, payload);

    if (response) {
        yield put(
            actions.bancoDeSangre.devolucionComponentes.setDevolucionSeleccionada(
                devolucionComponentesMapper.fromApiDevolucionById(response.data),
            ),
        );
    }
}

export function* watchDevolucionComponentesSaga() {
    yield takeLatest(
        actions.bancoDeSangre.devolucionComponentes.getOrderColumns.type,
        getPreferences,
    );
    yield takeLatest(
        actions.bancoDeSangre.devolucionComponentes.getSearchDevolucionComponente.type,
        withLoading(loadingOf('search'), getSearchDevolucionComponentes),
    );
    yield takeLatest(
        actions.bancoDeSangre.devolucionComponentes.addDevolucionComponentes.type,
        addDevolucionComponente,
    );
    yield takeLatest(
        actions.bancoDeSangre.devolucionComponentes.updateDevolucionComponentes.type,
        updateDevolucionComponente,
    );
    yield takeLatest(
        actions.bancoDeSangre.devolucionComponentes.deleteDevolucionComponentes.type,
        deleteDevolucionComponente,
    );
    yield takeLatest(
        actions.bancoDeSangre.devolucionComponentes.setUpdatetOrderColumns.type,
        setUpdateOrderColumns,
    );
    yield takeLatest(
        actions.bancoDeSangre.devolucionComponentes.createFragmentacionesDevolucionComponentes.type,
        withLoading(loadingOf('create'), createFragmentacionesDevolucionComponente),
    );
    yield takeLatest(
        actions.bancoDeSangre.devolucionComponentes.getDevolucionById.type,
        withLoading(loadingOf('detail'), getDevolucionById),
    );
}
