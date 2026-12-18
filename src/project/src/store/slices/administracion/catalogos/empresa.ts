import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type {
    _EmpresaConfiguracion,
    _EmpresaConfiguracionRequest,
    _EmpresaConfiguracionState,
} from 'models/administracion/catalogos/empresa';

const initialState: _EmpresaConfiguracionState = {
    combos: {
        delegaciones: [],
        estados: [],
        jefesServicio: [],
        municipios: [],
        paises: [],
        servicios: [],
        tiposBancoSangre: [],
        unidadesMedicas: [],
    },
    data: null,
    loading: false,
};

export const empresaSlice = createSlice({
    initialState,
    name: 'empresa',
    reducers: {
        getEmpresaConfiguracion: (state) => {
            state.loading = true;
        },
        getEmpresaCombos: () => undefined,
        getEmpresaEstados: (_state, _action: PayloadAction<number>) => undefined,
        getEmpresaMunicipios: (_state, _action: PayloadAction<number>) => undefined,
        setEmpresaCombos: (
            state,
            action: PayloadAction<Partial<_EmpresaConfiguracionState['combos']>>,
        ) => {
            state.combos = {
                ...state.combos,
                ...action.payload,
            };
        },
        resetEmpresaEstados: (state) => {
            state.combos.estados = [];
        },
        resetEmpresaMunicipios: (state) => {
            state.combos.municipios = [];
        },
        setEmpresaConfiguracion: (state, action: PayloadAction<_EmpresaConfiguracion | null>) => {
            state.data = action.payload;
            state.loading = false;
        },
        updateEmpresaConfiguracion: (
            state,
            _action: PayloadAction<_EmpresaConfiguracionRequest>,
        ) => {
            state.loading = true;
        },
        setEmpresaLoading: (state, action: PayloadAction<boolean>) => {
            state.loading = action.payload;
        },
    },
});

export const empresaActions = empresaSlice.actions;
