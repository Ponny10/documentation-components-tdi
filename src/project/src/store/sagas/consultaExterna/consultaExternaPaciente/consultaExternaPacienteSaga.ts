import { call, put, takeLatest } from 'redux-saga/effects';
import type { PayloadAction } from '@reduxjs/toolkit';

import { actions } from 'store/slices';
import { consultaExternaPacienteMapper } from './consultaExternaPacienteMapper';
import { consultaExternaPacienteRequest } from './consultaExternaPacienteRequest';
import {
    getCatalogDependencies,
    getCatalogDependenciesValidation,
    getCatalogs,
} from 'store/sagas/administracion/catalogos/baseCatalog/sagaCatalog';
import type {
    _ConsultaExternaPacienteResponse,
    _ConsultaExternaPacienteSearchRequest,
} from 'models/consultaExterna/consultaExternaPaciente';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import type { _SchemaConsultaExternaPaciente } from 'pages/consultaExterna/consultaExternaPaciente/schemaConsultaExternaPaciente';

function* getPreferences({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            consultaExternaPacienteRequest.getPreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.consultaExterna.consultaExternaPaciente.setOrderColumns(
                    consultaExternaPacienteMapper.fromApiOrderColumns(response.data),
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
        console.log('ERROR ORDERCOLUMNS CONSULTA EXTERNA PACIENTE ', error);
    }
}

function* getSearchConsultaExternaPaciente({
    payload,
}: PayloadAction<_ConsultaExternaPacienteSearchRequest>) {
    try {
        const response: _ResponseApi<_ResponseApiData<_ConsultaExternaPacienteResponse>> =
            yield call(consultaExternaPacienteRequest.search, payload);
        if (response.success) {
            yield put(
                actions.consultaExterna.consultaExternaPaciente.getOrderColumns(
                    response.data.metadata.vista.id,
                ),
            );
            yield put(
                actions.consultaExterna.consultaExternaPaciente.setSearchConsultaExternaPaciente(
                    consultaExternaPacienteMapper.fromApi(response.data),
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
        console.log('ERROR SEARCH CONSULTA EXTERNA PACIENTE ', error);
    }
}

function* setUpdatetOrderColumns({ payload }: PayloadAction<_OrderColumnsRequest[]>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            consultaExternaPacienteRequest.updatePreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.consultaExterna.consultaExternaPaciente.getOrderColumns(payload[0].vistaId),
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
        console.log('ERROR UPDATE PREFERENCES CONSULTA EXTERNA PACIENTE ', error);
    }
}

export function* watchConsultaExternaPacienteSaga() {
    yield takeLatest(
        actions.consultaExterna.consultaExternaPaciente.getCatalogDependencies.type,
        getCatalogDependencies(
            actions.consultaExterna.consultaExternaPaciente.setCatalogDependencies,
        ),
    );
    yield takeLatest(
        actions.consultaExterna.consultaExternaPaciente.getCatalogDependenciesValidation.type,
        getCatalogDependenciesValidation(
            actions.consultaExterna.consultaExternaPaciente.setCatalogDependenciesValidation,
        ),
    );
    yield takeLatest(actions.consultaExterna.consultaExternaPaciente.getCatalogs.type, getCatalogs);
    yield takeLatest(
        actions.consultaExterna.consultaExternaPaciente.getOrderColumns.type,
        getPreferences,
    );
    yield takeLatest(
        actions.consultaExterna.consultaExternaPaciente.getSearchConsultaExternaPaciente.type,
        getSearchConsultaExternaPaciente,
    );
    yield takeLatest(
        actions.consultaExterna.consultaExternaPaciente.setUpdatetOrderColumns.type,
        setUpdatetOrderColumns,
    );
}
