import type { PayloadAction } from '@reduxjs/toolkit';
import { call, put, select, takeLatest } from 'redux-saga/effects';

import { calendarioRequest } from 'store/sagas/laboratorio/calendario/calendarioRequest';
import type {
    _CalendarioRequest,
    _CalendarioResponse,
    _DiaNoLaboralRequest,
    _DiaNoLaboralUpdateRequest,
    _DiasNoLaboral,
    _InfoCalendario,
    _Leyenda,
    _LimiteDonadores,
    _MaxDonadoresRequest,
    _TipoDia,
} from 'models/laboratorio/calendario';
import { actions } from 'store/slices';
import type { RootState } from 'store/index';

const calendarioInfo = (state: RootState) => state.laboratorio.calendario.calendario.infoCalendario;

function* getCalendarioSearch({ payload }: PayloadAction<_CalendarioRequest>) {
    try {
        const response: _ResponseApi<_CalendarioResponse> = yield call(
            calendarioRequest.getCalendario,
            payload,
        );

        if (response.success) {
            yield put(actions.laboratorio.calendario.getTurnos());
            yield put(actions.laboratorio.calendario.getDiasNoLaboral());
            yield put(actions.laboratorio.calendario.getLeyendas());
            yield put(actions.laboratorio.calendario.getLimiteDonadores());
            yield put(actions.laboratorio.calendario.setCalendarioSearch(response.data));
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
        console.log('ERROR SEARCH CALENDARIO ', error);
    }
}

function* getLeyendas() {
    try {
        const response: _ResponseApi<_Leyenda[]> = yield call(calendarioRequest.getLeyendas);
        if (response.success) {
            yield put(actions.laboratorio.calendario.setLeyendas(response.data));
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
        console.log('ERROR OBTENER LEYENDAS ', error);
    }
}

function* getLimiteDonadores() {
    try {
        const response: _ResponseApi<_LimiteDonadores[]> = yield call(
            calendarioRequest.getLimiteDonadores,
        );
        if (response.success) {
            yield put(actions.laboratorio.calendario.setLimiteDonadores(response.data));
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
        console.log('ERROR OBTENER LIMITE DONADORES ', error);
    }
}

function* getDiasNoLaboral() {
    try {
        const response: _ResponseApi<_DiasNoLaboral[]> = yield call(
            calendarioRequest.getDiasNoLaboral,
        );
        if (response.success) {
            yield put(actions.laboratorio.calendario.setDiasNoLaboral(response.data));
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
        console.log('ERROR OBTENER DIAS NO LABORAL ', error);
    }
}

function* getTipoDiasNoLaborales() {
    try {
        const response: _ResponseApi<_TipoDia[]> = yield call(
            calendarioRequest.getTipoDiasNoLaborales,
        );
        if (response.success) {
            yield put(actions.laboratorio.calendario.setTipoDiasNoLaborales(response.data));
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
        console.log('ERROR OBTENER COMBO DIAS NO LABORALES ', error);
    }
}

function* addDiasNoLaborales({ payload }: PayloadAction<_DiaNoLaboralRequest>) {
    try {
        const { anio, mes }: _InfoCalendario = yield select(calendarioInfo);
        const response: _ResponseApi<_DiasNoLaboral[]> = yield call(
            calendarioRequest.addDiaNoLaboral,
            { ...payload, maxDonadores: payload.maxDonadores ?? null },
        );
        if (response.success) {
            yield put(actions.laboratorio.calendario.getCalendarioSearch({ anio, mes }));
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message:
                        payload.tipoDiaFk === 2
                            ? 'Día no laboral agregado correctamente'
                            : 'Día laboral limitado agregado correctamente',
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
        console.log('ERROR AL AGREGAR DIA NO LABORAL ', error);
    }
}

function* updateDiasNoLaborales({ payload }: PayloadAction<_DiaNoLaboralUpdateRequest>) {
    try {
        const { anio, mes }: _InfoCalendario = yield select(calendarioInfo);
        const response: _ResponseApi<_DiasNoLaboral[]> = yield call(
            calendarioRequest.updateDiaNoLaboral,
            payload,
        );
        if (response.success) {
            yield put(actions.laboratorio.calendario.getCalendarioSearch({ anio, mes }));
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Día laboral actualizado correctamente',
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
        console.log('ERROR AL ACTUALIZAR DIA NO LABORAL ', error);
    }
}

function* deleteDiaNoLaboral({ payload }: PayloadAction<number>) {
    try {
        const { anio, mes }: _InfoCalendario = yield select(calendarioInfo);
        const response: _ResponseApi<_DiasNoLaboral | _ApiErrorItem> = yield call(
            calendarioRequest.deleteDiaNoLaboral,
            payload,
        );
        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Día no laboral eliminado correctamente',
                    type: 'success',
                }),
            );
            yield put(actions.laboratorio.calendario.getCalendarioSearch({ anio, mes }));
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
        console.log('ERROR OBTENER COMBO DIAS NO LABORALES ', error);
    }
}

function* updateMaxDonares({ payload }: PayloadAction<_MaxDonadoresRequest>) {
    try {
        const { anio, mes }: _InfoCalendario = yield select(calendarioInfo);
        const response: _ResponseApi<_DiasNoLaboral> = yield call(
            calendarioRequest.updateMaxDonares,
            payload,
        );
        if (response.success) {
            yield put(actions.laboratorio.calendario.getCalendarioSearch({ anio, mes }));
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Máximo donares por día actualizado correctamente',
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
        console.log('ERROR AL ACTUALIZAR MAXIMO DONARES ', error);
    }
}

// TODO: Quitarlo getTurnos cuando back devuelva el id de turno
function* getTurnos() {
    try {
        const response: _ResponseApi<_ItemCatalog[]> = yield call(calendarioRequest.getTurnos);
        if (response.success) {
            yield put(actions.laboratorio.calendario.setTurnos(response.data));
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
        console.log('ERROR OBTENER TURNOS ', error);
    }
}

export function* watchCalendarioSagas() {
    yield takeLatest(actions.laboratorio.calendario.addDiaNoLaboral, addDiasNoLaborales);
    yield takeLatest(actions.laboratorio.calendario.updateDiaNoLaboral, updateDiasNoLaborales);
    yield takeLatest(actions.laboratorio.calendario.updateMaxDonares, updateMaxDonares);
    yield takeLatest(actions.laboratorio.calendario.deleteDiaNoLaboral, deleteDiaNoLaboral);
    yield takeLatest(actions.laboratorio.calendario.getCalendarioSearch, getCalendarioSearch);
    yield takeLatest(actions.laboratorio.calendario.getDiasNoLaboral, getDiasNoLaboral);
    yield takeLatest(actions.laboratorio.calendario.getLeyendas, getLeyendas);
    yield takeLatest(actions.laboratorio.calendario.getLimiteDonadores, getLimiteDonadores);
    yield takeLatest(actions.laboratorio.calendario.getTipoDiasNoLaborales, getTipoDiasNoLaborales);
    yield takeLatest(actions.laboratorio.calendario.getTurnos, getTurnos);
}
