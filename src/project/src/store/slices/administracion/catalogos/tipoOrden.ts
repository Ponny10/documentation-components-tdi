import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { _TipoOrdenState } from 'models/administracion/catalogos/tipoOrden';

const initialState: _TipoOrdenState = {
    tipoOrdenCombo: null,
};

export const tipoOrdenSlice = createSlice({
    initialState,
    name: 'tipoOrden',
    reducers: {
        setTipoOrdenCombo: (state, action: PayloadAction<_CatalogEntry>) => ({
            ...state,
            tipoOrdenCombo: action.payload,
        }),
    },
});

export const tipoOrdenActions = tipoOrdenSlice.actions;
