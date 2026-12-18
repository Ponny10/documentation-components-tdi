import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type {
    _IrradiacionBusquedaResponse,
    _IrradiacionState,
    _ProcesarIrradiacionRequest,
} from 'models/bancoDeSangre/irradiacion';

const initialState: _IrradiacionState = {
    donador: '',
    unidades: [],
};

export const irradiacionSlice = createSlice({
    initialState,
    name: 'irradiacionBancoDeSangre',
    reducers: {
        buscarUnidad: (_state, _action: PayloadAction<string>) => undefined,
        setResultado: (state, action: PayloadAction<_IrradiacionBusquedaResponse>) => {
            state.donador = action.payload.donador;
            state.unidades = action.payload.unidades.map((unidad) => ({
                ...unidad,
                seleccionada: false,
            }));
        },
        limpiarResultado: (state) => {
            state.donador = '';
            state.unidades = [];
        },
        seleccionarTodas: (state, action: PayloadAction<boolean>) => {
            state.unidades.forEach((unidad) => {
                unidad.seleccionada = action.payload;
            });
        },
        toggleSeleccion: (state, action: PayloadAction<string>) => {
            const unidad = state.unidades.find((item) => item.unidadId === action.payload);
            if (unidad) unidad.seleccionada = !unidad.seleccionada;
        },
        toggleVigente: (state, action: PayloadAction<string>) => {
            const unidad = state.unidades.find((item) => item.unidadId === action.payload);
            if (unidad) unidad.vigente = !unidad.vigente;
        },
        eliminarUnidad: (state, action: PayloadAction<string>) => {
            state.unidades = state.unidades.filter((unidad) => unidad.unidadId !== action.payload);
        },
        procesar: (_state, _action: PayloadAction<_ProcesarIrradiacionRequest>) => undefined,
    },
});

export const irradiacionActions = irradiacionSlice.actions;
