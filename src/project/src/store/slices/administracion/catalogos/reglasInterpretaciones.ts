import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type {
    _ReglasInterpretaciones,
    _ReglasInterpretacionesState,
} from 'models/administracion/catalogos/reglasInterpretaciones';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import type { _ReglasInterpretacionesFormInput } from 'pages/administracion/catalogos/reglasInterpretaciones/schemaReglasInterpretaciones';

const initialState: _ReglasInterpretacionesState = {
    reglasInterpretacionesCombo: null,
    catalogos: null,
    dependenciasCatalogos: {
        context: '',
        dependencies: [],
    },
    dependenciasCatalogosValidation: {
        context: '',
        missingDependencies: [],
    },
    orderColumns: [],
    response: {
        data: {
            info: {
                count: 0,
                pages: 0,
                currentPage: 1,
                pageSize: 10,
                next: '',
                prev: '',
            },
            results: [],
        },
        metadata: {
            vista: {
                id: 0,
                nombre: '',
            },
        },
    },
};

export const reglasInterpretacionesSlice = createSlice({
    initialState,
    name: 'reglasInterpretaciones',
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
        getOrderColumns: (_state, _action: PayloadAction<number>) => undefined,
        setOrderColumns: (state, action: PayloadAction<_OrderColumnsResponse[]>) => {
            state.orderColumns = action.payload;
        },
        updateOrderColumnsVisibility: (
            state,
            action: PayloadAction<{ id: number; visible: boolean }>,
        ) => {
            const { id, visible } = action.payload;
            state.orderColumns = state.orderColumns.map((col) =>
                col.vistaColumnaId === id ? { ...col, visible } : col,
            );
        },
        setUpdatetOrderColumns: (_state, _payload: PayloadAction<_OrderColumnsRequest[]>) =>
            undefined,
        setCurrentPage: (state, action: PayloadAction<number>) => {
            state.response.data.info.currentPage = action.payload;
        },
        setPageSize: (state, action: PayloadAction<number>) => {
            state.response.data.info.pageSize = action.payload;
        },
        setReglasInterpretacionesCombo: (state, action: PayloadAction<_CatalogEntry>) => {
            state.reglasInterpretacionesCombo = action.payload;
        },
        getSearchReglasInterpretaciones: (_state, _payload: PayloadAction<_RequestParamsSearch>) =>
            undefined,
        setSearchReglasInterpretaciones: (
            state,
            action: PayloadAction<_ResponseApiData<_ReglasInterpretaciones>>,
        ) => {
            state.response.data.info = action.payload.data.info;
            state.response.data.results = action.payload.data.results;
            state.response.metadata = action.payload.metadata;
        },
        addReglasInterpretaciones: (
            _state,
            _payload: PayloadAction<_ReglasInterpretacionesFormInput>,
        ) => undefined,
        updateReglasInterpretaciones: (
            _state,
            _payload: PayloadAction<_UpdateRequestCatalog<_ReglasInterpretacionesFormInput>>,
        ) => undefined,
        deleteReglasInterpretaciones: (_state, _payload: PayloadAction<number>) => undefined,
    },
});

export const reglasInterpretacionesActions = reglasInterpretacionesSlice.actions;
