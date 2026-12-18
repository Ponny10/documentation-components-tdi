import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type {
    _InterpretacionesTabla,
    _InterpretacionesTablaState,
} from 'models/administracion/catalogos/interpretacionesTabla';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import type { _InterpretacionesTablaFormInput } from 'pages/administracion/catalogos/interpretacionesTabla/schemaInterpretacionesTabla';

const initialState: _InterpretacionesTablaState = {
    reglasInterpretacionesCombo: null,
    interpretacionesTablaCombo: null,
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

export const interpretacionesTablaSlice = createSlice({
    initialState,
    name: 'interpretacionesTabla',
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
        getSearchInterpretacionesTabla: (_state, _payload: PayloadAction<_RequestParamsSearch>) =>
            undefined,
        setSearchInterpretacionesTabla: (
            state,
            action: PayloadAction<_ResponseApiData<_InterpretacionesTabla>>,
        ) => {
            state.response.data.info = action.payload.data.info;
            state.response.data.results = action.payload.data.results;
            state.response.metadata = action.payload.metadata;
        },
        addInterpretacionesTabla: (
            _state,
            _payload: PayloadAction<_InterpretacionesTablaFormInput>,
        ) => undefined,
        updateInterpretacionesTabla: (
            _state,
            _payload: PayloadAction<_UpdateRequestCatalog<_InterpretacionesTablaFormInput>>,
        ) => undefined,
        deleteInterpretacionesTabla: (_state, _payload: PayloadAction<number>) => undefined,
    },
});

export const interpretacionesTablaActions = interpretacionesTablaSlice.actions;
