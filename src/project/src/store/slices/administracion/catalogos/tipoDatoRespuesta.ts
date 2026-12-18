import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { _TipoDatoRespuestaState } from 'models/administracion/catalogos/tipoDatoRespuesta';

const initialState: _TipoDatoRespuestaState = {
    tipoDatoRespuestaCombo: null,
};

export const tipoDatoRespuestaSlice = createSlice({
    initialState,
    name: 'tipoDatoRespuesta',
    reducers: {
        setTipoDatoCombo: (state, action: PayloadAction<_CatalogEntry>) => ({
            ...state,
            tipoDatoRespuestaCombo: action.payload,
        }),
    },
});

export const tipoDatoRespuestaActions = tipoDatoRespuestaSlice.actions;
