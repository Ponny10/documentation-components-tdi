import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type { _TipoEnvioState } from 'models/administracion/catalogos/tipoEnvio';

const initialState: _TipoEnvioState = {
    tipoEnvioCombo: null,
};

export const tipoEnvioSlice = createSlice({
    initialState,
    name: 'tipoEnvio',
    reducers: {
        setTipoEnvioCombo: (state, action: PayloadAction<_CatalogEntry>) => ({
            ...state,
            tipoEnvioCombo: action.payload,
        }),
    },
});

export const tipoEnvioActions = tipoEnvioSlice.actions;
