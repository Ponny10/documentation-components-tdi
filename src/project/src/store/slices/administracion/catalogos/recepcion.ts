import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type { _RecepcionState } from 'models/administracion/catalogos/recepcion';

const initialState: _RecepcionState = {
    recepcionCombo: null,
};

export const recepcionSlice = createSlice({
    initialState,
    name: 'recepcion',
    reducers: {
        setRecepcionCombo: (state, action: PayloadAction<_CatalogEntry>) => {
            state.recepcionCombo = action.payload;
        },
    },
});

export const recepcionActions = recepcionSlice.actions;
export default recepcionSlice.reducer;
