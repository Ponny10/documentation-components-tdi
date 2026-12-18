import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { _TipoEdadMedidaState } from 'models/administracion/catalogos/tipoEdadMedida';

const initialState: _TipoEdadMedidaState = {
    tipoEdadMedidaCombo: null,
};

export const tipoEdadMedidaSlice = createSlice({
    initialState,
    name: 'tipoEdadMedida',
    reducers: {
        setTipoEdadMedidaCombo: (state, action: PayloadAction<_CatalogEntry>) => ({
            ...state,
            tipoEdadMedidaCombo: action.payload,
        }),
    },
});

export const tipoEdadMedidaActions = tipoEdadMedidaSlice.actions;
