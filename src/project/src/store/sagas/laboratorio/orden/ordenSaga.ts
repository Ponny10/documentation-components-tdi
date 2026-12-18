import type { PayloadAction } from '@reduxjs/toolkit';
import { call, put, takeLatest } from 'redux-saga/effects';

import { actions } from 'store/slices';
import { ordenMapper } from './ordenMapper';
import { ordenRequest } from './ordenRequest';
import {
    getCatalogDependencies,
    getCatalogDependenciesValidation,
    getCatalogs,
} from 'store/sagas/administracion/catalogos/baseCatalog/sagaCatalog';
import type { _OrdenRequest } from 'models/laboratorio/orden';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import type { _Paciente, _RequestParamsPaciente } from 'models/dashboard/ingreso/FormIngreso';
import type { _PacienteResponse } from 'models/laboratorio/ordenesMultiples';
import type { _SchemaOrden } from 'pages/bancoDeSangre/ordenes/schemaOrden';

function* getOrderColumnsPaciente({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            ordenRequest.getOrderColumnsPaciente,
            payload,
        );
        if (response.success) {
            yield put(
                actions.laboratorio.orden.setOrderColumnsPaciente(
                    ordenMapper.fromApiOrderColumnsPacientes(response.data),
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
        console.log('ERROR ORDERCOLUMNS PACIENTES ', error);
    }
}

function* getPacientesSearch({ payload }: PayloadAction<_RequestParamsPaciente>) {
    try {
        const response: _ResponseApi<_ResponseApiData<_PacienteResponse>> = yield call(
            ordenRequest.getPacientesSearch,
            payload,
        );
        if (response.success) {
            yield put(
                actions.laboratorio.orden.getOrderColumnsPaciente(response.data.metadata.vista.id),
            );
            yield put(
                actions.laboratorio.orden.setPacienteSearch(ordenMapper.fromApi(response.data)),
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
        console.log('ERROR EN BUSQUEDA DE PACIENTE = ', error);
    }
}

function* setUpdatetOrderColumns({ payload }: PayloadAction<_OrderColumnsRequest[]>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            ordenRequest.updatePreferencesPaciente,
            payload,
        );
        if (response.success) {
            yield put(actions.laboratorio.orden.getOrderColumnsPaciente(payload[0].vistaId));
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
        console.log('ERROR ACTUALIZAR PREFERENCIAS PACIENTE', error);
    }
}

function* addOrden({ payload }: PayloadAction<_OrdenRequest>) {
    try {
        // TODO: Quitar ese horroroso de any
        const response: _ResponseApi<any> = yield call(ordenRequest.addOrden, payload);
        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Orden agregado correctamente.',
                    type: 'success',
                }),
            );
            yield put(actions.dashboard.tabs.closeTab('bancodesangre/orden'));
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
        console.log('ERROR AL AGREGAR ORDEN');
    }
}

export function* watchOrdenSagas() {
    yield takeLatest(
        actions.laboratorio.orden.getCatalogDependencies.type,
        getCatalogDependencies(actions.laboratorio.orden.setCatalogDependencies),
    );
    yield takeLatest(
        actions.laboratorio.orden.getCatalogDependenciesValidation.type,
        getCatalogDependenciesValidation(
            actions.laboratorio.orden.setCatalogDependenciesValidation,
        ),
    );
    yield takeLatest(actions.laboratorio.orden.getCatalogs.type, getCatalogs);
    yield takeLatest(actions.laboratorio.orden.getPacienteSearch.type, getPacientesSearch);
    yield takeLatest(
        actions.laboratorio.orden.getOrderColumnsPaciente.type,
        getOrderColumnsPaciente,
    );
    yield takeLatest(
        actions.laboratorio.orden.setUpdatetOrderColumnsPaciente.type,
        setUpdatetOrderColumns,
    );
    yield takeLatest(actions.laboratorio.orden.addOrden.type, addOrden);
}
