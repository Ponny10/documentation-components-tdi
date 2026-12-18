import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { _ClaveIntegradorState } from 'models/administracion/catalogos/claveIntegrador';

const initialState: _ClaveIntegradorState = {
    claveIntegradorCombo: null,
};

export const claveIntegradorSlice = createSlice({
    initialState,
    name: 'claveIntegrador',
    reducers: {
        setClaveIntegradorCombo: (state, action: PayloadAction<_CatalogEntry | null>) => {
            state.claveIntegradorCombo = action.payload;
        },
    },
});

export const claveIntegradorActions = claveIntegradorSlice.actions;
