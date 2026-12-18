// store/sagas/general/searchPacienteSaga.ts
import { call, put, race, select, take, takeLatest } from 'redux-saga/effects';
import type { Action, PayloadAction } from '@reduxjs/toolkit';

import { actions } from 'store/slices';
import { baseCatalogMapper } from 'src/utils/mappers/baseCatalogs';
import type { _OrderColumnsResponse } from 'models/administracion/catalogos/baseCatalog';
import type { _Paciente, _RequestParamsPaciente } from 'models/dashboard/ingreso/FormIngreso';
import { ingresoRequest } from 'store/sagas/dashboard/ingreso/ingresoRequest';
import type { RootState } from 'store/index';

const { fromApiOrderColumns } = baseCatalogMapper;

type _SearchPacientePayload = { contextId: string } & _RequestParamsPaciente;
type _GetOrderColumnsPayload = { contextId: string; vistaId: number };

const resetForContext = (contextId: string) => (action: Action) =>
    actions.searchPaciente.resetContext.match(action) && action.payload.contextId === contextId;

function* getSearchPaciente({ payload }: PayloadAction<_SearchPacientePayload>) {
    const { contextId, ...params } = payload;
    try {
        let response: _ResponseApi<_ResponseApiData<_Paciente>>;

        const { pacienteSimilar, pacienteSimilarProps } = yield select(
            (state: RootState) =>
                state.searchPaciente[contextId] ?? {
                    pacienteSimilar: false,
                    pacienteSimilarProps: { nombre: '' },
                },
        );

        if (pacienteSimilar) {
            response = yield call(ingresoRequest.getSearchPacienteSimilar, {
                page: params.page,
                pageSize: params.pageSize,
                apellidoMaterno: pacienteSimilarProps.apeMaterno,
                apellidoPaterno: pacienteSimilarProps.apePaterno,
                nombre: pacienteSimilarProps.nombre,
            });
        } else {
            response = yield call(ingresoRequest.getSearchPaciente, params);
        }

        if (response.success) {
            yield put(
                actions.searchPaciente.getOrderColumns({
                    contextId,
                    vistaId: response.data.metadata.vista.id,
                }),
            );
            yield put(
                actions.searchPaciente.setSearchPaciente({
                    contextId,
                    info: response.data.data.info,
                    results: response.data.data.results,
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
        console.log('ERROR EN SEARCHPACIENTE GENERAL ', error);
    }
}

function* getOrderColumns({ payload }: PayloadAction<_GetOrderColumnsPayload>) {
    const { contextId, vistaId } = payload;
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            ingresoRequest.getPreferences,
            vistaId,
        );
        if (response.success) {
            yield put(
                actions.searchPaciente.setOrderColumns({
                    contextId,
                    orderColumns: fromApiOrderColumns(response.data),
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
        console.log('ERROR ORDERCOLUMNS SEARCHPACIENTE GENERAL ', error);
    }
}

export function* watchSearchPacienteSaga() {
    yield takeLatest(
        actions.searchPaciente.getSearchPaciente.type,
        function* (action: PayloadAction<_SearchPacientePayload>) {
            yield race({
                request: call(getSearchPaciente, action),
                reset: take(resetForContext(action.payload.contextId)),
            });
        },
    );
    yield takeLatest(
        actions.searchPaciente.getOrderColumns.type,
        function* (action: PayloadAction<_GetOrderColumnsPayload>) {
            yield race({
                request: call(getOrderColumns, action),
                reset: take(resetForContext(action.payload.contextId)),
            });
        },
    );
}
