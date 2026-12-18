import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type {
    _ConfiguracionImpresionesState,
    _PrintObject,
} from 'models/dashboard/configuracionImpresiones';

const initialState: _ConfiguracionImpresionesState = {
    config: [],
    configDraft: [],
    impresoras: [],
};

export const configuracionImpresionesSlice = createSlice({
    name: 'configuracionImpresiones',
    initialState,
    reducers: {
        getImpresoras: (_state) => undefined,
        setImpresoras: (state, action: PayloadAction<string[]>) => {
            state.impresoras = action.payload;
        },
        getConfiguracionActual: (_state) => undefined,
        setConfiguracionActual: (state, action) => {
            state.config = action.payload;
            state.configDraft = action.payload;
        },
        updateDraft: (state, action: PayloadAction<{ tipo: number; impresora: string }>) => {
            const { tipo, impresora } = action.payload;
            const index = state.configDraft.findIndex((c) => c.tipo === tipo);
            if (index !== -1) {
                state.configDraft[index].impresora = impresora;
            } else {
                state.configDraft.push({ tipo, impresora });
            }
        },
        saveConfiguracion: (
            _state,
            _action: PayloadAction<{ tipo: number; impresora: string }[]>,
        ) => undefined,
        setConfiguracionGuardada: (state) => {
            state.config = state.configDraft;
        },
        imprimir: (_state, _action: PayloadAction<_PrintObject>) => undefined,
    },
});

export const configuracionImpresionesActions = configuracionImpresionesSlice.actions;
