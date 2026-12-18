import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type { CalendarConfigDay, CalendarDay } from 'models/citaAgenda';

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

type CitaAgendaState = {
    months: Record<string, CalendarDay[]>;
    loadingMonths: Record<string, boolean>;
    configuration: CalendarConfigDay[];
    configurationLoaded: boolean;
    configurationLoading: boolean;
};

const initialState: CitaAgendaState = {
    months: {},
    loadingMonths: {},
    configuration: [],
    configurationLoaded: false,
    configurationLoading: false,
};

export const citaAgendaSlice = createSlice({
    name: 'citaAgenda',
    initialState,
    reducers: {
        preloadRequested: (state) => state,
        loadMonthRequested: (state, action: PayloadAction<MonthRequest>) => {
            void action;
            return state;
        },
        setMonth: (
            state,
            action: PayloadAction<{ key: string; days: CalendarDay[] }>,
        ) => {
            state.months[action.payload.key] = action.payload.days;
        },
        setMonthLoading: (
            state,
            action: PayloadAction<{ key: string; loading: boolean }>,
        ) => {
            state.loadingMonths[action.payload.key] = action.payload.loading;
        },
        loadConfigurationRequested: (
            state,
            action: PayloadAction<ConfigurationRequest | undefined>,
        ) => {
            void action;
            return state;
        },
        setConfiguration: (state, action: PayloadAction<CalendarConfigDay[]>) => {
            state.configuration = action.payload;
            state.configurationLoaded = true;
        },
        setConfigurationLoading: (state, action: PayloadAction<boolean>) => {
            state.configurationLoading = action.payload;
        },
        clear: () => initialState,
    },
});

export const citaAgendaActions = citaAgendaSlice.actions;
