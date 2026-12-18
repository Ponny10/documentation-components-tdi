import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type { _GrupoRH, _GrupoRHState } from 'models/administracion/catalogos/grupoRH';
import type { _Medico, _MedicoState } from 'models/administracion/catalogos/medico';
import type { _SchemaGrupoRH } from 'pages/administracion/catalogos/grupoRH/schemaGrupoRH';
import type { _SchemaMedico } from 'pages/administracion/catalogos/medico/schemaMedico';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';

const initialState: _MedicoState = {
    catalogos: null,
    dependenciasCatalogos: {
        context: '',
        dependencies: [],
    },
    dependenciasCatalogosValidation: {
        context: '',
        missingDependencies: [],
    },
    medicoCombo: null,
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

export const medicoSlice = createSlice({
    initialState,
    name: 'medico',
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
        setMedicoCombo: (state, action: PayloadAction<_CatalogEntry>) => {
            state.medicoCombo = action.payload;
        },
        getSearchMedico: (_state, _payload: PayloadAction<_RequestParamsSearch>) => undefined,
        setSearchMedico: (state, action: PayloadAction<_ResponseApiData<_Medico>>) => {
            state.response.data.info = action.payload.data.info;
            state.response.data.results = action.payload.data.results;
            state.response.metadata = action.payload.metadata;
        },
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
        setCurrentPage: (state, action: PayloadAction<number>) => {
            state.response.data.info.currentPage = action.payload;
        },
        setPageSize: (state, action: PayloadAction<number>) => {
            state.response.data.info.pageSize = action.payload;
        },
        addMedico: (_state, _action: PayloadAction<_SchemaMedico>) => undefined,
        updateMedico: (_state, _action: PayloadAction<_UpdateRequestCatalog<_SchemaMedico>>) =>
            undefined,
        deleteMedico: (_state, _action: PayloadAction<number>) => undefined,
    },
});

export const medicoActions = medicoSlice.actions;
