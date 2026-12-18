import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type {
    _InterpretacionesTexto,
    _InterpretacionesTextoState,
} from 'models/administracion/catalogos/interpretacionesTexto';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import type { _InterpretacionesTextoFormInput } from 'pages/administracion/catalogos/interpretacionesTexto/schemaInterpretacionesTexto';

const initialState: _InterpretacionesTextoState = {
    interpretacionesTextoCombo: null,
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

export const interpretacionesTextoSlice = createSlice({
    initialState,
    name: 'interpretacionesTexto',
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
        getSearchInterpretacionesTexto: (_state, _payload: PayloadAction<_RequestParamsSearch>) =>
            undefined,
        setSearchInterpretacionesTexto: (
            state,
            action: PayloadAction<_ResponseApiData<_InterpretacionesTexto>>,
        ) => {
            state.response.data.info = action.payload.data.info;
            state.response.data.results = action.payload.data.results;
            state.response.metadata = action.payload.metadata;
        },
        addInterpretacionesTexto: (
            _state,
            _payload: PayloadAction<_InterpretacionesTextoFormInput>,
        ) => undefined,
        updateInterpretacionesTexto: (
            _state,
            _payload: PayloadAction<_UpdateRequestCatalog<_InterpretacionesTextoFormInput>>,
        ) => undefined,
        deleteInterpretacionesTexto: (_state, _payload: PayloadAction<number>) => undefined,
    },
});

export const interpretacionesTextoActions = interpretacionesTextoSlice.actions;
