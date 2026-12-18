import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type { _UsuarioInternoState } from 'models/administracion/catalogos/usuarioInterno';

const initialState: _UsuarioInternoState = {
    usuarioInternoCombo: null,
};

export const usuarioInternoSlice = createSlice({
    initialState,
    name: 'usuarioInterno',
    reducers: {
        setUsuarioInternoCombo: (state, action: PayloadAction<_CatalogEntry>) => ({
            ...state,
            usuarioInternoCombo: action.payload,
        }),
    },
});

export const usuarioInternoActions = usuarioInternoSlice.actions;
