import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { _TipoDatoState } from 'models/administracion/catalogos/tipoDato';

const initialState: _TipoDatoState = {
    tipoDatoCombo: null,
};

export const tipoDatoSlice = createSlice({
    initialState,
    name: 'tipoDato',
    reducers: {
        setTipoDatoCombo: (state, action: PayloadAction<_CatalogEntry>) => ({
            ...state,
            tipoDatoCombo: action.payload,
        }),
    },
});

export const tipoDatoActions = tipoDatoSlice.actions;
