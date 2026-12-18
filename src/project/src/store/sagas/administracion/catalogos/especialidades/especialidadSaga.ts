import { call, put, select, takeLatest } from 'redux-saga/effects';
import type { PayloadAction } from '@reduxjs/toolkit';

import type {
    _Especialidad,
    _EspecialidadesResponse,
} from 'models/administracion/catalogos/especialidades';
import { especialidadesRequest } from './especialidadesRequest';
import { actions } from 'store/slices';
import type { RootState } from 'store/index';
import type { _SchemaEspecialidades } from 'pages/administracion/catalogos/especialidades/schemaEspecialidades';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import { especialidadMapper } from './especialidadesMapper';
import { apiCall } from 'src/utils/sagaUtils';

const pagination = (state: RootState) =>
    state.administracion.catalogos.especialidadesReducer.response.data.info;

function* getPreferences({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            especialidadesRequest.getPreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.especialidadActions.setOrderColumns(
                    especialidadMapper.fromApiOrderColumns(response.data),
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
        console.log('ERROR ORDERCOLUMNS ESPECIALIDAD ', error);
    }
}

function* getSearchEspecialidad({ payload }: PayloadAction<_RequestParamsSearch>) {
    try {
        const response: _ResponseApi<_ResponseApiData<_EspecialidadesResponse>> = yield call(
            especialidadesRequest.search,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.especialidadActions.getOrderColumns(
                    response.data.metadata.vista.id,
                ),
            );
            yield put(
                actions.administracion.catalogos.especialidadActions.setSearchEspecialidad(
                    especialidadMapper.fromApi(response.data),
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
        console.log('ERROR EN SEARCH ESPECIALIDAD ', error);
    }
}

function* addEspecialidad({ payload }: PayloadAction<_SchemaEspecialidades>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_EspecialidadesResponse> | null = yield* apiCall(
        especialidadesRequest.add,
        especialidadMapper.toApi(payload),
    );
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Especialidad agregado correctamente.',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.especialidadActions.getSearchEspecialidad({
                busqueda: '',
                page: currentPage,
                pageSize: pageSize,
            }),
        );
    }
}

function* updateEspecialidad({
    payload,
}: PayloadAction<_UpdateRequestCatalog<_SchemaEspecialidades>>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_EspecialidadesResponse> | null = yield* apiCall(
        especialidadesRequest.update,
        {
            catalogItemId: payload.catalogItemId,
            ...especialidadMapper.toApi(payload),
        },
    );
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Especialidad actualizado correctamente.',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.especialidadActions.getSearchEspecialidad({
                busqueda: '',
                page: currentPage,
                pageSize: pageSize,
            }),
        );
    }
}

function* deleteEspecialidad({ payload }: PayloadAction<number>) {
    try {
        const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
        const response: _ResponseApi<_EspecialidadesResponse> = yield call(
            especialidadesRequest.delete,
            payload,
        );
        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Especialidad eliminado correctamente.',
                    type: 'success',
                }),
            );
            yield put(
                actions.administracion.catalogos.especialidadActions.getSearchEspecialidad({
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
        console.log('FALLO AL ELIMINAR ESPECIALIDAD ', error);
    }
}

function* setUpdatetOrderColumns({ payload }: PayloadAction<_OrderColumnsRequest[]>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            especialidadesRequest.updatePreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.especialidadActions.getOrderColumns(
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
        console.log('ERROR ACTUALIZAR PREFERENCIAS ESPECIALIDAD', error);
    }
}

export function* watchEspecialidadesSagas() {
    yield takeLatest(
        actions.administracion.catalogos.especialidadActions.getOrderColumns.type,
        getPreferences,
    );
    yield takeLatest(
        actions.administracion.catalogos.especialidadActions.getSearchEspecialidad.type,
        getSearchEspecialidad,
    );
    yield takeLatest(
        actions.administracion.catalogos.especialidadActions.addEspecialidad.type,
        addEspecialidad,
    );
    yield takeLatest(
        actions.administracion.catalogos.especialidadActions.updateEspecialidad.type,
        updateEspecialidad,
    );
    yield takeLatest(
        actions.administracion.catalogos.especialidadActions.deleteEspecialidad.type,
        deleteEspecialidad,
    );
    yield takeLatest(
        actions.administracion.catalogos.especialidadActions.setUpdatetOrderColumns.type,
        setUpdatetOrderColumns,
    );
}
