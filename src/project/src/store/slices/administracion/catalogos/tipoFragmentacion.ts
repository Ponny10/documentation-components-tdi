import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { _TipoFragmentacionState } from 'models/administracion/catalogos/tipoFragmentacion';

const initialState: _TipoFragmentacionState = {
    tipoFragmentacionCombo: null,
    catalogos: null,
    dependenciasCatalogos: {
        context: '',
        dependencies: [],
    },
    dependenciasCatalogosValidation: {
        context: '',
        missingDependencies: [],
    },
};

export const tipoFragmentacionSlice = createSlice({
    initialState,
    name: 'tipoFragmentacion',
    reducers: {
        setTipoFragmentacionCombo: (state, action: PayloadAction<_CatalogEntry>) => {
            state.tipoFragmentacionCombo = action.payload;
        },
        getCatalogDependencies: (_state, _action: PayloadAction<string>) => undefined,
        setCatalogDependencies: (state, action: PayloadAction<_CatalogDependencies>) => {
            state.dependenciasCatalogos.context = action.payload.context;
            state.dependenciasCatalogos.dependencies = action.payload.dependencies;
        },
        getCatalogDependenciesValidation: (
            _state,
            _action: PayloadAction<_CatalogValidationRequest>,
        ) => undefined,
        setCatalogDependenciesValidation: (
            state,
            action: PayloadAction<_CatalogValidationResponse>,
        ) => {
            state.dependenciasCatalogosValidation.context = action.payload.context;
            state.dependenciasCatalogosValidation.missingDependencies =
                action.payload.missingDependencies;
        },
        getCatalogs: (_state, _payload: PayloadAction<_CatalogValidationRequest>) => undefined,
    },
});

export const tipoFragmentacionActions = tipoFragmentacionSlice.actions;
