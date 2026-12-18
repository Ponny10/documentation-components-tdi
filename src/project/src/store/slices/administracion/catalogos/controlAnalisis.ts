import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type {
    _ControlAnalisisFilters,
    _ControlAnalisisMode,
    _ControlAnalisisRequest,
    _ControlAnalisisResponse,
    _ControlAnalisisState,
} from 'models/administracion/catalogos/controlAnalisis';

const now = new Date();
const thirtyDaysAgo = new Date();
thirtyDaysAgo.setDate(now.getDate() - 30);

const defaultFilters: _ControlAnalisisFilters = {
    controlId: 0,
    lote: '',
    codigoExamen: '',
    fechaInicio: thirtyDaysAgo.toISOString(),
    fechaFin: now.toISOString(),
};

const createModeState = () => ({
    data: null,
    filters: { ...defaultFilters },
    loading: false,
});

const initialState: _ControlAnalisisState = {
    westgard: createModeState(),
    trending: createModeState(),
    shift: createModeState(),
};

type ModePayload<T> = {
    mode: _ControlAnalisisMode;
    data: T;
};

export const controlAnalisisSlice = createSlice({
    initialState,
    name: 'controlAnalisis',
    reducers: {
        getControlAnalisis: (_state, _action: PayloadAction<_ControlAnalisisRequest>) => undefined,
        setControlAnalisis: (
            state,
            action: PayloadAction<ModePayload<_ControlAnalisisResponse>>,
        ) => {
            state[action.payload.mode].data = action.payload.data;
            state[action.payload.mode].loading = false;
        },
        setControlAnalisisLoading: (
            state,
            action: PayloadAction<ModePayload<boolean>>,
        ) => {
            state[action.payload.mode].loading = action.payload.data;
        },
        setControlAnalisisFilters: (
            state,
            action: PayloadAction<ModePayload<Partial<_ControlAnalisisFilters>>>,
        ) => {
            state[action.payload.mode].filters = {
                ...state[action.payload.mode].filters,
                ...action.payload.data,
            };
        },
    },
});

export const controlAnalisisActions = controlAnalisisSlice.actions;
