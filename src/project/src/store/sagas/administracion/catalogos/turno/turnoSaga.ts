import { call, put, select, takeLatest } from 'redux-saga/effects';
import type { PayloadAction } from '@reduxjs/toolkit';

import { actions } from 'store/slices';
import type { RootState } from 'store/index';
import { turnoRequest } from './turnoRequest';
import type { _Turno, _TurnoResponse } from 'models/administracion/catalogos/turno';
import type { _SchemaTurno } from 'pages/administracion/catalogos/turno/schemaTurno';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import { turnoMapper } from './turnoMapper';
import { apiCall } from 'src/utils/sagaUtils';

const pagination = (state: RootState) =>
    state.administracion.catalogos.turnoReducer.response.data.info;
function* getPreferences({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            turnoRequest.getPreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.turnoActions.setOrderColumns(
                    turnoMapper.fromApiOrderColumns(response.data),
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
        console.log('ERROR ORDERCOLUMNS TURNO ', error);
    }
}

function* getSearchTurno({ payload }: PayloadAction<_RequestParamsSearch>) {
    try {
        const response: _ResponseApi<_ResponseApiData<_TurnoResponse>> = yield call(
            turnoRequest.search,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.turnoActions.getOrderColumns(
                    response.data.metadata.vista.id,
                ),
            );
            yield put(
                actions.administracion.catalogos.turnoActions.setSearchTurno(
                    turnoMapper.fromApi(response.data),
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
        console.log('ERROR EN SEARCH TURNO ', error);
    }
}

function* getHorariosDeTurno({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_ItemCatalog[]> = yield call(
            turnoRequest.getHorarios,
            payload,
        );
        if (response.success) {
            const horarios = response.data.flatMap(({ descripcion }) =>
                descripcion.split(',').map((hora) => {
                    const label = hora.trim();
                    return { id: Number(label.replace(':', '')), descripcion: label };
                }),
            );
            yield put(
                actions.administracion.catalogos.turnoActions.setHorariosDeTurno(horarios),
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
        console.log('ERROR EN HORARIOS DE TURNO ', error);
    }
}

function* addTurno({ payload }: PayloadAction<_SchemaTurno>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_TurnoResponse> | null = yield* apiCall(
        turnoRequest.add,
        turnoMapper.toApi(payload),
    );
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Turno agregado correctamente.',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.turnoActions.getSearchTurno({
                busqueda: '',
                page: currentPage,
                pageSize: pageSize,
            }),
        );
    }
}

function* updateTurno({ payload }: PayloadAction<_UpdateRequestCatalog<_SchemaTurno>>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_TurnoResponse> | null = yield* apiCall(turnoRequest.update, {
        catalogItemId: payload.catalogItemId,
        ...turnoMapper.toApi(payload),
    });
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Turno actualizado correctamente.',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.turnoActions.getSearchTurno({
                busqueda: '',
                page: currentPage,
                pageSize: pageSize,
            }),
        );
    }
}

function* deleteTurno({ payload }: PayloadAction<number>) {
    try {
        const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
        const response: _ResponseApi<_TurnoResponse> = yield call(turnoRequest.delete, payload);
        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Turno eliminado correctamente.',
                    type: 'success',
                }),
            );
            yield put(
                actions.administracion.catalogos.turnoActions.getSearchTurno({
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
        console.log('FALLO AL ELIMINAR TURNO ', error);
    }
}

function* setUpdatetOrderColumns({ payload }: PayloadAction<_OrderColumnsRequest[]>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            turnoRequest.updatePreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.turnoActions.getOrderColumns(payload[0].vistaId),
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
        console.log('ERROR ACTUALIZAR PREFERENCIAS TURNO', error);
    }
}

export function* watchTurnoSagas() {
    yield takeLatest(
        actions.administracion.catalogos.turnoActions.getOrderColumns.type,
        getPreferences,
    );
    yield takeLatest(
        actions.administracion.catalogos.turnoActions.getSearchTurno.type,
        getSearchTurno,
    );
    yield takeLatest(
        actions.administracion.catalogos.turnoActions.getHorariosDeTurno.type,
        getHorariosDeTurno,
    );
    yield takeLatest(actions.administracion.catalogos.turnoActions.addTurno.type, addTurno);
    yield takeLatest(actions.administracion.catalogos.turnoActions.updateTurno.type, updateTurno);
    yield takeLatest(actions.administracion.catalogos.turnoActions.deleteTurno.type, deleteTurno);
    yield takeLatest(
        actions.administracion.catalogos.turnoActions.setUpdatetOrderColumns.type,
        setUpdatetOrderColumns,
    );
}
