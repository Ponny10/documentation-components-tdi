import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type {
    _CalendarioRequest,
    _CalendarioResponse,
    _CalendarioState,
    _DiaNoLaboralRequest,
    _DiaNoLaboralUpdateRequest,
    _DiasNoLaboral,
    _Leyenda,
    _LimiteDonadores,
    _MaxDonadoresRequest,
    _TipoDia,
} from 'models/laboratorio/calendario';

export const initialState: _CalendarioState = {
    calendario: {
        infoCalendario: {
            mes: new Date().getMonth() + 1,
            anio: new Date().getFullYear(),
            numeroDias: 0,
        },
        turnos: [],
    },
    diasNoLaboral: [],
    leyendas: [],
    limiteDonadores: [],
    listTurno: [],
    listTipoDiaNoLaboral: [],
};

export const calendarioSlice = createSlice({
    initialState,
    name: 'calendario',
    reducers: {
        getCalendarioSearch: (_state, _action: PayloadAction<_CalendarioRequest>) => undefined,
        setCalendarioSearch: (
            state: _CalendarioState,
            action: PayloadAction<_CalendarioResponse>,
        ) => {
            state.calendario.infoCalendario = action.payload.infoCalendario;
            state.calendario.turnos = action.payload.turnos;
        },
        getLeyendas: () => undefined,
        setLeyendas: (state, action: PayloadAction<_Leyenda[]>) => {
            state.leyendas = action.payload;
        },
        getLimiteDonadores: () => undefined,
        setLimiteDonadores: (state, action: PayloadAction<_LimiteDonadores[]>) => {
            state.limiteDonadores = action.payload;
        },
        getDiasNoLaboral: () => undefined,
        setDiasNoLaboral: (state, action: PayloadAction<_DiasNoLaboral[]>) => {
            state.diasNoLaboral = action.payload;
        },
        getTipoDiasNoLaborales: () => undefined,
        setTipoDiasNoLaborales: (state, action: PayloadAction<_TipoDia[]>) => {
            state.listTipoDiaNoLaboral = action.payload;
        },
        addDiaNoLaboral: (_state, _payload: PayloadAction<_DiaNoLaboralRequest>) => undefined,
        updateDiaNoLaboral: (_state, _payload: PayloadAction<_DiaNoLaboralUpdateRequest>) =>
            undefined,
        deleteDiaNoLaboral: (_state, _payload: PayloadAction<number>) => undefined,
        updateMaxDonares: (_state, _payload: PayloadAction<_MaxDonadoresRequest>) => undefined,
        // TODO: Quitar estas acciones cuando back devuelva el id del turno
        getTurnos: () => undefined,
        setTurnos: (state, action: PayloadAction<_ItemCatalog[]>) => {
            state.listTurno = action.payload;
        },
    },
});

export const calendarioActions = calendarioSlice.actions;
