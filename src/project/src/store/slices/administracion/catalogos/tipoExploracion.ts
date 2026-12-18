import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { _TipoExploracionState } from 'models/administracion/catalogos/tipoExploracion';

const initialState: _TipoExploracionState = {
    tiposExploracionCombo: null,
};

export const tipoExploracionSlice = createSlice({
    initialState,
    name: 'tipoExploracion',
    reducers: {
        setTipoExploracionCombo: (state, action: PayloadAction<_CatalogEntry>) => {
            state.tiposExploracionCombo = action.payload;
        },
    },
});

export const tipoExploracionActions = tipoExploracionSlice.actions;
export default tipoExploracionSlice.reducer;
