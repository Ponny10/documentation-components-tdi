import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type { _TipoProcesamientoState } from 'models/administracion/catalogos/tipoProcesamiento';

const initialState: _TipoProcesamientoState = {
    tipoProcesamientoCombo: null,
};

export const tipoProcesamientoSlice = createSlice({
    initialState,
    name: 'tipoProcesamiento',
    reducers: {
        setTipoProcesamientoCombo: (state, action: PayloadAction<_CatalogEntry>) => ({
            ...state,
            tipoProcesamientoCombo: action.payload,
        }),
    },
});

export const tipoProcesamientoActions = tipoProcesamientoSlice.actions;
