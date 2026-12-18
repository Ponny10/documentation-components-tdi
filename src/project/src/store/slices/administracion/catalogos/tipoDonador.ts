import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { _TipoDonadorState } from 'models/administracion/catalogos/tipoDonador';

const initialState: _TipoDonadorState = {
    tipoDonadorCombo: null,
};

export const tipoDonadorSlice = createSlice({
    name: 'tipoDonador',
    initialState,
    reducers: {
        setTipoDonadorCombo: (state, action: PayloadAction<_CatalogEntry>) => {
            state.tipoDonadorCombo = action.payload;
        },
    },
});

export const tipoDonadorActions = tipoDonadorSlice.actions;
