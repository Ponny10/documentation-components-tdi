import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { _TipoDerechoHabienteState } from 'models/administracion/catalogos/tipoDerechoHabiente';

const initialState: _TipoDerechoHabienteState = {
    tipoDerechoHabienteCombo: null,
};

export const tipoDerechoHabienteSlice = createSlice({
    initialState,
    name: 'tipoDerechoHabiente',
    reducers: {
        setTipoDerechoHabienteCombo: (state, action: PayloadAction<_CatalogEntry>) => ({
            ...state,
            tipoDerechoHabienteCombo: action.payload,
        }),
    },
});

export const tipoDerechoHabienteActions = tipoDerechoHabienteSlice.actions;
