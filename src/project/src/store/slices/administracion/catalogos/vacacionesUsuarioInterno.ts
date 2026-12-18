import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type {
    _VacacionesUsuarioInterno,
    _VacacionesUsuarioInternoState,
} from 'models/administracion/catalogos/vacacionesUsuarioInterno';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import type { VacacionesUsuarioInternoFormInput } from 'pages/administracion/catalogos/vacacionesUsuarioInterno/schemaVacacionesUsuarioInterno';

const initialState: _VacacionesUsuarioInternoState = {
    vacacionesUsuarioInternoCombo: null,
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

export const vacacionesUsuarioInternoSlice = createSlice({
    initialState,
    name: 'vacacionesUsuarioInterno',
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
        getSearchVacacionesUsuarioInterno: (
            _state,
            _payload: PayloadAction<_RequestParamsSearch>,
        ) => undefined,
        setSearchVacacionesUsuarioInterno: (
            state,
            action: PayloadAction<_ResponseApiData<_VacacionesUsuarioInterno>>,
        ) => {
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
        addVacacionesUsuarioInterno: (
            _state,
            _action: PayloadAction<VacacionesUsuarioInternoFormInput>,
        ) => undefined,
        updateVacacionesUsuarioInterno: (
            _state,
            _action: PayloadAction<_UpdateRequestCatalog<VacacionesUsuarioInternoFormInput>>,
        ) => undefined,
        deleteVacacionesUsuarioInterno: (_state, _action: PayloadAction<number>) => undefined,
    },
});

export const vacacionesUsuarioInternoActions = vacacionesUsuarioInternoSlice.actions;
