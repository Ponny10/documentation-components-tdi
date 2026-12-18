import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { _TipoMetodoInterpretacionState } from 'models/administracion/catalogos/tipoMetodoInterpretaciones';

const initialState: _TipoMetodoInterpretacionState = {
    tipoMetodoInterpretacionCombo: null,
};

export const tipoMetodoInterpretacionSlice = createSlice({
    initialState,
    name: 'tipoMetodoInterpretacion',
    reducers: {
        setTipoMetodoInterpretacionCombo: (state, action: PayloadAction<_CatalogEntry>) => ({
            ...state,
            tipoMetodoInterpretacionCombo: action.payload,
        }),
    },
});

export const tipoMetodoInterpretacionActions = tipoMetodoInterpretacionSlice.actions;
