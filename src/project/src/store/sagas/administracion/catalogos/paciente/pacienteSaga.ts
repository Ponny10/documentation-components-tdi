import type { PayloadAction } from '@reduxjs/toolkit';
import { put, select, takeLatest } from 'redux-saga/effects';

import { actions } from 'store/slices';
import { pacienteMapper } from './pacientesMapper';
import { pacienteRequest } from './pacientesRequest';
import type { _AltaPaciente, _EdicionPaciente, _PacienteResponse } from 'models/administracion/catalogos/paciente';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import type { _SchemaPaciente } from 'pages/administracion/catalogos/paciente/schemaPaciente';
import type { RootState } from 'store/index';
import { apiCall } from 'src/utils/sagaUtils';
import {
    getCatalogDependencies,
    getCatalogDependenciesValidation,
    getCatalogs,
} from '../baseCatalog/sagaCatalog';

const pagination = (state: RootState) =>
    state.administracion.catalogos.pacienteReducer.response.data.info;

function* getPreferences({ payload }: PayloadAction<number>) {
    const response: _ResponseApi<_OrderColumnsResponse[]> | null = yield* apiCall(
        pacienteRequest.getPreferences,
        payload,
    );
    if (response) {
        yield put(
            actions.administracion.catalogos.pacienteActions.setOrderColumns(
                pacienteMapper.fromApiOrderColumns(response.data),
            ),
        );
    }
}

function* setUpdatetOrderColumns({ payload }: PayloadAction<_OrderColumnsRequest[]>) {
    const response: _ResponseApi<_OrderColumnsResponse[]> | null = yield* apiCall(
        pacienteRequest.updatePreferences,
        payload,
    );
    if (response) {
        yield put(
            actions.administracion.catalogos.pacienteActions.getOrderColumns(payload[0].vistaId),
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

function* getSearchPaciente({ payload }: PayloadAction<_RequestParamsSearch>) {
    const response: _ResponseApi<_ResponseApiData<_PacienteResponse>> | null = yield* apiCall(
        pacienteRequest.search,
        payload,
    );
    if (response) {
        yield put(
            actions.administracion.catalogos.pacienteActions.getOrderColumns(
                response.data.metadata.vista.id,
            ),
        );
        yield put(
            actions.administracion.catalogos.pacienteActions.setSearchPaciente(
                pacienteMapper.fromApi(response.data),
            ),
        );
    }
}

function* addPaciente({ payload }: PayloadAction<_AltaPaciente<_SchemaPaciente>>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_PacienteResponse> | null = yield* apiCall(
        pacienteRequest.add,
        payload,
    );
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Paciente agregado correctamente',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.pacienteActions.getSearchPaciente({
                busqueda: '',
                page: currentPage,
                pageSize,
            }),
        );
    }
}

function* updatePaciente({ payload }: PayloadAction<_EdicionPaciente<_SchemaPaciente>>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_PacienteResponse> | null = yield* apiCall(
        pacienteRequest.update,
        payload,
    );
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Paciente actualizado correctamente',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.pacienteActions.getSearchPaciente({
                busqueda: '',
                page: currentPage,
                pageSize,
            }),
        );
    }
}

function* deletePaciente({ payload }: PayloadAction<number>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_PacienteResponse> | null = yield* apiCall(
        pacienteRequest.delete,
        payload,
    );
    if (response) {
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Paciente eliminado correctamente',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.pacienteActions.getSearchPaciente({
                busqueda: '',
                page: currentPage,
                pageSize,
            }),
        );
    }
}

export function* watchPacienteSagas() {
    yield takeLatest(
        actions.administracion.catalogos.pacienteActions.getCatalogDependencies.type,
        getCatalogDependencies(
            actions.administracion.catalogos.pacienteActions.setCatalogDependencies,
        ),
    );
    yield takeLatest(
        actions.administracion.catalogos.pacienteActions.getCatalogDependenciesValidation.type,
        getCatalogDependenciesValidation(
            actions.administracion.catalogos.pacienteActions.setCatalogDependenciesValidation,
        ),
    );
    yield takeLatest(
        actions.administracion.catalogos.pacienteActions.getCatalogs.type,
        getCatalogs,
    );
    yield takeLatest(
        actions.administracion.catalogos.pacienteActions.getOrderColumns.type,
        getPreferences,
    );
    yield takeLatest(
        actions.administracion.catalogos.pacienteActions.setUpdatetOrderColumns.type,
        setUpdatetOrderColumns,
    );
    yield takeLatest(
        actions.administracion.catalogos.pacienteActions.getSearchPaciente.type,
        getSearchPaciente,
    );
    yield takeLatest(
        actions.administracion.catalogos.pacienteActions.addPaciente.type,
        addPaciente,
    );
    yield takeLatest(
        actions.administracion.catalogos.pacienteActions.updatePaciente.type,
        updatePaciente,
    );
    yield takeLatest(
        actions.administracion.catalogos.pacienteActions.deletePaciente.type,
        deletePaciente,
    );
}
