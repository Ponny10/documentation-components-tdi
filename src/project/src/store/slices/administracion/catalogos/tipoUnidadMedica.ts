import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type { _TipoUnidadMedicaState } from 'models/administracion/catalogos/tipoUnidadMedica';

const initialState: _TipoUnidadMedicaState = {
    tipoUnidadMedicaCombo: null,
};

export const tipoUnidadMedicaSlice = createSlice({
    initialState,
    name: 'tipoUnidadMedica',
    reducers: {
        setTipoUnidadMedicaCombo: (state, action: PayloadAction<_CatalogEntry>) => ({
            ...state,
            tipoUnidadMedicaCombo: action.payload,
        }),
    },
});

export const tipoUnidadMedicaActions = tipoUnidadMedicaSlice.actions;
