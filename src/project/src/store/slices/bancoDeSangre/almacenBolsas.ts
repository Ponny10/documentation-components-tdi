import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type {
    _AlmacenBolsasState,
    _AlmacenBolsasSearchBundle,
    _AlmacenBolsaSearchParams,
} from 'models/bancoDeSangre/almacenBolsas';
import type {
    _OrderColumns,
    _OrderColumnsRequest,
} from 'models/administracion/catalogos/baseCatalog';

const initialState: _AlmacenBolsasState = {
    catalogos: null,
    dependenciasCatalogos: {
        context: '',
        dependencies: [],
    },
    dependenciasCatalogosValidation: {
        context: '',
        missingDependencies: [],
    },
    response: {
        data: {
            info: {
                count: 0,
                pages: 1,
                currentPage: 1,
                pageSize: 10,
                next: '',
                prev: '',
            },
            results: [],
        },
        metadata: { vista: { id: 0, nombre: 'AlmacenFragmentaciones' } },
    },
    summary: null,
    loading: false,
    error: null,
    preferencesLoading: false,
    preferencesError: null,
    orderColumns: [],
    vistaId: null,
    params: null,
};

export const almacenBolsasSlice = createSlice({
    name: 'almacenBolsas',
    initialState,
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
        search: (state, action: PayloadAction<_AlmacenBolsaSearchParams>) => {
            state.loading = true;
            state.error = null;
            state.params = action.payload;
            state.response.data.results = [];
            state.summary = null;
        },
        setSearch: (state, action: PayloadAction<_AlmacenBolsasSearchBundle>) => {
            if (state.vistaId !== action.payload.response.metadata.vista.id) {
                state.orderColumns = [];
                state.preferencesError = null;
                state.preferencesLoading = false;
            }
            state.response = action.payload.response;
            state.summary = action.payload.summary;
            state.loading = false;
            state.error = null;
            state.vistaId = action.payload.response.metadata.vista.id;
        },
        searchFailed: (state, action: PayloadAction<string>) => {
            state.loading = false;
            state.error = action.payload;
            state.response.data.results = [];
            state.summary = null;
        },
        getOrderColumns: (state, _action: PayloadAction<number>) => {
            state.preferencesLoading = true;
            state.preferencesError = null;
        },
        setOrderColumns: (state, action: PayloadAction<_OrderColumns[]>) => {
            state.orderColumns = action.payload;
            state.preferencesLoading = false;
            state.preferencesError = null;
        },
        preferencesFailed: (state, action: PayloadAction<string>) => {
            state.preferencesLoading = false;
            state.preferencesError = action.payload;
        },
        updateOrderColumnsVisibility: (
            state,
            action: PayloadAction<{ field: string; visible: boolean }>,
        ) => {
            state.orderColumns = state.orderColumns.map((column) =>
                column.field === action.payload.field
                    ? { ...column, visible: action.payload.visible }
                    : column,
            );
        },
        setOrderColumnsLocally: (state, action: PayloadAction<_OrderColumns[]>) => {
            state.orderColumns = action.payload;
        },
        saveOrderColumns: (_state, _action: PayloadAction<_OrderColumnsRequest[]>) => undefined,
        saveOrderColumnsFailed: (state, action: PayloadAction<string>) => {
            state.preferencesError = action.payload;
        },
    },
});

export const almacenBolsasActions = almacenBolsasSlice.actions;
