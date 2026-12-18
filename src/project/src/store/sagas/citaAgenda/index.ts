import { call, put, select, takeEvery, takeLatest } from 'redux-saga/effects';
import type { PayloadAction } from '@reduxjs/toolkit';

import type { CalendarConfigDay, CalendarDay } from 'models/citaAgenda';
import { getCitaAgendaMonthKey } from 'models/citaAgenda';
import type { RootState } from 'store/index';
import { actions } from 'store/slices';
import { requestApi } from 'utils/requestAPI';

type MonthRequest = {
    anio: number;
    mes: number;
    force?: boolean;
    silent?: boolean;
};

type ConfigurationRequest = {
    force?: boolean;
    silent?: boolean;
};

type CalendarConfigurationResponse = {
    dias?: CalendarConfigDay[];
    Dias?: CalendarConfigDay[];
};

const showError = (message: string) =>
    actions.general.setToast({ id: Date.now(), message, type: 'error' as const });

function* loadMonth(action: PayloadAction<MonthRequest>) {
    const { anio, mes, force = false, silent = false } = action.payload;
    const key = getCitaAgendaMonthKey(anio, mes);
    const state: RootState = yield select();

    if (!force && state.citaAgenda.months[key]) return;
    if (state.citaAgenda.loadingMonths[key]) return;

    yield put(actions.citaAgenda.setMonthLoading({ key, loading: true }));
    try {
        const response: _ResponseApi<CalendarDay[]> = yield call(requestApi<CalendarDay[]>, {
            method: 'GET',
            target: `api/Cita/Calendario?anio=${anio}&mes=${mes}`,
            isLoading: false,
        });

        if (response.success) {
            yield put(actions.citaAgenda.setMonth({ key, days: response.data ?? [] }));
        } else if (!silent) {
            yield put(
                showError(
                    response.errors?.[0]?.message ?? 'No fue posible consultar el calendario.',
                ),
            );
        }
    } catch (error) {
        if (!silent) yield put(showError('No fue posible consultar el calendario.'));
        console.error('Calendar preload error:', error);
    } finally {
        yield put(actions.citaAgenda.setMonthLoading({ key, loading: false }));
    }
}

function* loadConfiguration(action: PayloadAction<ConfigurationRequest | undefined>) {
    const { force = false, silent = false } = action.payload ?? {};
    const state: RootState = yield select();

    if (!force && state.citaAgenda.configurationLoaded) return;
    if (state.citaAgenda.configurationLoading) return;

    yield put(actions.citaAgenda.setConfigurationLoading(true));
    try {
        const response: _ResponseApi<CalendarConfigurationResponse> = yield call(
            requestApi<CalendarConfigurationResponse>,
            {
            method: 'GET',
            target: 'api/Cita/ConfiguracionAgenda',
            isLoading: false,
            },
        );

        if (response.success) {
            const payload = response.data;
            yield put(actions.citaAgenda.setConfiguration(payload?.dias ?? payload?.Dias ?? []));
        } else if (!silent) {
            yield put(
                showError(
                    response.errors?.[0]?.message ??
                        'No fue posible obtener la configuracion del calendario.',
                ),
            );
        }
    } catch (error) {
        if (!silent) {
            yield put(showError('No fue posible obtener la configuracion del calendario.'));
        }
        console.error('Calendar configuration preload error:', error);
    } finally {
        yield put(actions.citaAgenda.setConfigurationLoading(false));
    }
}

function* preload() {
    const now = new Date();
    yield put(actions.citaAgenda.loadConfigurationRequested({ silent: true }));
    yield put(
        actions.citaAgenda.loadMonthRequested({
            anio: now.getFullYear(),
            mes: now.getMonth() + 1,
            silent: true,
        }),
    );
}

export function* watchCitaAgendaSagas() {
    yield takeLatest(actions.citaAgenda.preloadRequested.type, preload);
    yield takeEvery(actions.citaAgenda.loadMonthRequested.type, loadMonth);
    yield takeLatest(actions.citaAgenda.loadConfigurationRequested.type, loadConfiguration);
}
