import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type {
    _MotivoRechazo,
    _MotivoRechazoState,
} from 'models/administracion/catalogos/motivoRechazo';
import type { _SchemaMotivoRechazo } from 'pages/administracion/catalogos/motivoRechazo/schemaMotivoRechazo';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';

const initialState: _MotivoRechazoState = {
    catalogos: null,
    dependenciasCatalogos: {
        context: '',
        dependencies: [],
    },
    dependenciasCatalogosValidation: {
        context: '',
        missingDependencies: [],
    },
    motivosRechazoCombo: null,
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

export const motivoRechazoSlice = createSlice({
    initialState,
    name: 'motivoRechazo',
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
        getOrderColumns: (_state, _payload: PayloadAction<number>) => undefined,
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
        setMotivoRechazoCombo: (state, action: PayloadAction<_CatalogEntry>) => {
            state.motivosRechazoCombo = action.payload;
        },
        getSearchMotivoRechazo: (_state, _payload: PayloadAction<_RequestParamsSearch>) => undefined,
        setSearchMotivoRechazo: (
            state,
            action: PayloadAction<_ResponseApiData<_MotivoRechazo>>,
        ) => {
            state.response.data.info = action.payload.data.info;
            state.response.data.results = action.payload.data.results;
            state.response.metadata = action.payload.metadata;
        },
        setCurrentPage: (state, action: PayloadAction<number>) => {
            state.response.data.info.currentPage = action.payload;
        },
        setPageSize: (state, action: PayloadAction<number>) => {
            state.response.data.info.pageSize = action.payload;
        },
        addMotivoRechazo: (_state, _action: PayloadAction<_SchemaMotivoRechazo>) => undefined,
        updateMotivoRechazo: (
            _state,
            _action: PayloadAction<_UpdateRequestCatalog<_SchemaMotivoRechazo>>,
        ) => undefined,
        deleteMotivoRechazo: (_state, _action: PayloadAction<number>) => undefined,
    },
});

export const motivoRechazoActions = motivoRechazoSlice.actions;
