import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type {
    _FirmasQueryPayload,
    _FirmasResponse,
    _FirmasState,
    _GuardarFirmasPayload,
    _SetLocalFirmaPayload,
} from 'models/general/firmas';

const initialState: _FirmasState = {
    firmas: [],
    hasFirmaDonador: false,
    hasFirmaMedico: false,
    localFirmas: {
        donador: '',
        medico: '',
    },
    firmasLoading: false,
    firmasError: null,
};

export const firmasSlice = createSlice({
    initialState,
    name: 'firmas',
    reducers: {
        setFirma: (state, action: PayloadAction<_SetLocalFirmaPayload>) => {
            state.localFirmas[action.payload.tipo] = action.payload.archivoBase64;
        },
        getFirmas: (state, _action: PayloadAction<_FirmasQueryPayload>) => {
            state.firmas = [];
            state.hasFirmaDonador = false;
            state.hasFirmaMedico = false;
            state.firmasLoading = true;
            state.firmasError = null;
        },
        setFirmas: (state, action: PayloadAction<_FirmasResponse[]>) => {
            state.firmas = action.payload;
            state.hasFirmaDonador = action.payload.some((f) => f.activa && f.firmadoPorDonador);
            state.hasFirmaMedico = action.payload.some((f) => f.activa && f.firmadoPorMedico);
            state.firmasLoading = false;
        },
        guardarFirmas: (_state, _action: PayloadAction<_GuardarFirmasPayload>) => {},
        resetFirmas: (state) => {
            state.firmas = [];
            state.hasFirmaDonador = false;
            state.hasFirmaMedico = false;
            state.localFirmas = {
                donador: '',
                medico: '',
            };
        },
        getFirmasExistentes: (state, _action: PayloadAction<_FirmasQueryPayload>) => {
            state.firmasLoading = true;
            state.firmasError = null;
        },
        setFirmasExistentes: (state, action: PayloadAction<_FirmasResponse>) => {
            state.hasFirmaDonador = action.payload.firmadoPorDonador;
            state.hasFirmaMedico = action.payload.firmadoPorMedico;
            state.firmasLoading = false;
        },
        setFirmasError: (state, action: PayloadAction<string>) => {
            state.firmasLoading = false;
            state.firmasError = action.payload;
        },
    },
});

export const firmasActions = firmasSlice.actions;
