import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type {
    _ImpresionMultipleRequest,
    _ImpresionMultipleState,
} from 'models/bancoDeSangre/impresionMultiple';

const initialState: _ImpresionMultipleState = {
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

export const impresionMultipleSlice = createSlice({
    initialState,
    name: 'impresionMultiple',
    reducers: {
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
        imprimirFragmentaciones: (_state, _action: PayloadAction<_ImpresionMultipleRequest>) =>
            undefined,
    },
});

export const impresionMultipleActions = impresionMultipleSlice.actions;
