import { put, select, takeLatest } from 'redux-saga/effects';
import type { PayloadAction } from '@reduxjs/toolkit';

import { actions } from 'store/slices';
import type { RootState } from 'store/index';
import { apiCall } from 'src/utils/sagaUtils';
import { notificacionesMapper } from './notificacionesMapper';
import { notificacionesRequest } from './notificacionesRequest';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import type { _NotificacionResponse } from 'models/dashboard/notificaciones';
import type { _SchemaNotificacionPlantilla } from 'pages/dashboard/notificaciones/schemaNotificacion';
import type {
    _NotificacionPlantilla,
    _NotificacionPlantillaResponse,
} from 'models/general/notificacion';

const pagination = (state: RootState) => state.dashboard.notificaciones.response.data.info;

function* refreshNotificaciones() {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    yield put(
        actions.dashboard.notificaciones.getSearchNotificaciones({
            busqueda: '',
            page: currentPage,
            pageSize,
        }),
    );
}

function* getPreferences({ payload }: PayloadAction<number>) {
    const response: _ResponseApi<_OrderColumnsResponse[]> | null = yield* apiCall(
        notificacionesRequest.getPreferences,
        payload,
    );
    if (response) {
        yield put(
            actions.dashboard.notificaciones.setOrderColumns(
                notificacionesMapper.fromApiOrderColumns(response.data),
            ),
        );
    }
}

function* getSearchNotificaciones({ payload }: PayloadAction<_RequestParamsSearch>) {
    const response: _ResponseApi<_ResponseApiData<_NotificacionPlantillaResponse>> | null =
        yield* apiCall(notificacionesRequest.search, payload);
    if (response) {
        yield put(
            actions.dashboard.notificaciones.getOrderColumns(response.data.metadata.vista.id),
        );
        yield put(
            actions.dashboard.notificaciones.setSearchNotificaciones(
                notificacionesMapper.fromApi(response.data),
            ),
        );
    }
}

function* addNotificacion({ payload }: PayloadAction<_SchemaNotificacionPlantilla>) {
    const response = yield* apiCall(notificacionesRequest.add, notificacionesMapper.toApi(payload));
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Notificación agregada correctamente',
                type: 'success',
            }),
        );
        yield* refreshNotificaciones();
    }
}

function* updateNotificacion({
    payload,
}: PayloadAction<_UpdateRequestCatalog<_SchemaNotificacionPlantilla>>) {
    const response = yield* apiCall(notificacionesRequest.update, {
        catalogItemId: payload.catalogItemId,
        ...notificacionesMapper.toApi(payload),
    });
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Notificación actualizada correctamente',
                type: 'success',
            }),
        );
        yield* refreshNotificaciones();
    }
}

function* deleteNotificacion({ payload }: PayloadAction<number>) {
    const response = yield* apiCall(notificacionesRequest.delete, payload);
    if (response) {
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Notificación eliminada correctamente',
                type: 'success',
            }),
        );
        yield* refreshNotificaciones();
    }
}

function* setUpdatetOrderColumns({ payload }: PayloadAction<_OrderColumnsRequest[]>) {
    const response = yield* apiCall(notificacionesRequest.updatePreferences, payload);
    if (response) {
        yield put(actions.dashboard.notificaciones.getOrderColumns(payload[0].vistaId));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Preferencias de columnas actualizadas',
                type: 'success',
            }),
        );
    }
}

export function* watchNotificacionesSagas() {
    yield takeLatest(actions.dashboard.notificaciones.getOrderColumns.type, getPreferences);
    yield takeLatest(
        actions.dashboard.notificaciones.getSearchNotificaciones.type,
        getSearchNotificaciones,
    );
    yield takeLatest(actions.dashboard.notificaciones.addNotificacion.type, addNotificacion);
    yield takeLatest(actions.dashboard.notificaciones.updateNotificacion.type, updateNotificacion);
    yield takeLatest(actions.dashboard.notificaciones.deleteNotificacion.type, deleteNotificacion);
    yield takeLatest(
        actions.dashboard.notificaciones.setUpdatetOrderColumns.type,
        setUpdatetOrderColumns,
    );
}
