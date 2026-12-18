import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type {
    _Localidad,
    _LocalidadState,
    _StateRequestParamsSearch,
} from 'models/administracion/catalogos/localidad';
import type { _SchemaLocalidad } from 'pages/administracion/catalogos/localidad/schemaLocalidad';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';

const initialState: _LocalidadState = {
    catalogos: null,
    dependenciasCatalogos: {
        context: '',
        dependencies: [],
    },
    dependenciasCatalogosValidation: {
        context: '',
        missingDependencies: [],
    },
    localidadesCombo: null,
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

export const localidadSlice = createSlice({
    initialState,
    name: 'localidad',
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
        getLocalidades: (_state, _action: PayloadAction<number>) => undefined,
        setLocalidades: (state, action: PayloadAction<_CatalogEntry>) => {
            state.localidadesCombo = action.payload;
        },
        getSearchLocalidad: (_state, _payload: PayloadAction<_StateRequestParamsSearch>) =>
            undefined,
        setSearchLocalidad: (state, action: PayloadAction<_ResponseApiData<_Localidad>>) => {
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
        addLocalidad: (_state, _action: PayloadAction<_SchemaLocalidad>) => undefined,
        updateLocalidad: (
            _state,
            _action: PayloadAction<_UpdateRequestCatalog<_SchemaLocalidad>>,
        ) => undefined,
        deleteLocalidad: (_state, _action: PayloadAction<number>) => undefined,
    },
});

export const localidadActions = localidadSlice.actions;
