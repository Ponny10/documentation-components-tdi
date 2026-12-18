import type { PayloadAction } from '@reduxjs/toolkit';
import type { RootState } from 'store/index';
import { reservacionesRequest } from './reservacionesRequest';
import { call, put, select, takeLatest } from 'redux-saga/effects';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import { actions } from 'store/slices';
import { reservacionesMapper } from './reservacionesMapper';
import { apiCall, withLoading } from 'src/utils/sagaUtils';
import type {
    _Reservacion,
    _ReservacionRequest,
    _ReservacionResponse,
} from 'models/bancoDeSangre/reservaciones';
import type { _SchemaReservaciones } from 'pages/bancoDeSangre/reservaciones/schemaReservaciones';
import { reservacionesActions } from 'store/slices/bancoDeSangre/reservaciones';

const pagination = (state: RootState) => state.bancoDeSangre.reservaciones.response.data.info;

function* getPreferences({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            reservacionesRequest.getPreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.bancoDeSangre.reservaciones.setOrderColumns(
                    reservacionesMapper.fromApiOrderColumns(response.data),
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
        console.log('ERROR ORDERCOLUMNS RESERVACIONES ', error);
    }
}

function* getSearchReservaciones({ payload }: PayloadAction<_RequestParamsSearch>) {
    const response: _ResponseApi<_ResponseApiData<_ReservacionResponse>> = yield apiCall(
        reservacionesRequest.search,
        payload,
    );
    if (response.success) {
        yield put(
            actions.bancoDeSangre.reservaciones.getOrderColumns(response.data.metadata.vista.id),
        );
        yield put(
            actions.bancoDeSangre.reservaciones.setSearchReservaciones(
                reservacionesMapper.fromApi(response.data),
            ),
        );
    }
}

function* addReservacion({ payload }: PayloadAction<_ReservacionRequest>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_ReservacionResponse> = yield apiCall(
        reservacionesRequest.add,
        payload,
    );
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Reservación agregada correctamente',
                type: 'success',
            }),
        );
        yield put(
            actions.bancoDeSangre.reservaciones.getSearchReservaciones({
                busqueda: '',
                page: currentPage,
                pageSize,
            }),
        );
    }
}

function* updateReservacion({
    payload,
}: PayloadAction<_UpdateRequestCatalog<_SchemaReservaciones>>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_ReservacionResponse> | null = yield* apiCall(
        reservacionesRequest.update,
        payload,
    );
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Reservación actualizada correctamente',
                type: 'success',
            }),
        );
        yield put(
            actions.bancoDeSangre.reservaciones.getSearchReservaciones({
                busqueda: '',
                page: currentPage,
                pageSize,
            }),
        );
    }
}

function* deleteReservacion({ payload }: PayloadAction<number>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_Reservacion> = yield apiCall(
        reservacionesRequest.delete,
        payload,
    );

    if (!response) return;

    yield put(
        actions.general.setToast({
            id: Date.now(),
            message: 'Reservación eliminada correctamente',
            type: 'success',
        }),
    );
    yield put(
        actions.bancoDeSangre.reservaciones.getSearchReservaciones({
            busqueda: '',
            page: currentPage,
            pageSize,
        }),
    );
}

function* setUpdatetOrderColumns({ payload }: PayloadAction<_OrderColumnsRequest[]>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            reservacionesRequest.updatePreferences,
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
                actions.bancoDeSangre.reservaciones.getSearchReservaciones({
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
        console.log('ERROR UPDATE PREFERENCES ', error);
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Error al actualizar las preferencias',
                type: 'error',
            }),
        );
    }
}

export function* watchReservacionesSaga() {
    yield takeLatest(actions.bancoDeSangre.reservaciones.getOrderColumns.type, getPreferences);
    yield takeLatest(
        actions.bancoDeSangre.reservaciones.getSearchReservaciones.type,
        withLoading(
            (value) => reservacionesActions.setLoading({ key: 'search', value }),
            getSearchReservaciones,
        ),
    );
    yield takeLatest(actions.bancoDeSangre.reservaciones.addReservacion.type, addReservacion);
    yield takeLatest(actions.bancoDeSangre.reservaciones.updateReservacion.type, updateReservacion);
    yield takeLatest(actions.bancoDeSangre.reservaciones.deleteReservacion.type, deleteReservacion);
    yield takeLatest(
        actions.bancoDeSangre.reservaciones.setUpdatetOrderColumns.type,
        setUpdatetOrderColumns,
    );
}
