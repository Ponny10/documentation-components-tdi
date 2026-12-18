import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type { _TipoOrigenState } from 'models/administracion/catalogos/tipoOrigen';

const initialState: _TipoOrigenState = {
    tipoOrigenCombo: null,
};

export const tipoOrigenSlice = createSlice({
    initialState,
    name: 'tipoOrigen',
    reducers: {
        setTipoOrigenCombo: (_state, action: PayloadAction<_CatalogEntry>) => ({
            tipoOrigenCombo: action.payload,
        }),
    },
});

export const tipoOrigenActions = tipoOrigenSlice.actions;
