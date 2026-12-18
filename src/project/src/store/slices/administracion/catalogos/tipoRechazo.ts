import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type { _TipoRechazoState } from 'models/administracion/catalogos/tipoRechazo';

const initialState: _TipoRechazoState = {
    tipoRechazoCombo: null,
};

export const tipoRechazoSlice = createSlice({
    initialState,
    name: 'tipoRechazo',
    reducers: {
        setTipoRechazoCombo: (state, action: PayloadAction<_CatalogEntry>) => ({
            ...state,
            tipoRechazoCombo: action.payload,
        }),
    },
});

export const tipoRechazoActions = tipoRechazoSlice.actions;
