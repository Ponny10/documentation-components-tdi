import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type {
    _Municipio,
    _MunicipioState,
    _StateRequestParamsSearch,
} from 'models/administracion/catalogos/municipio';
import type { _SchemaMunicipio } from 'pages/administracion/catalogos/municipio/schemaMunicipio';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';

const initialState: _MunicipioState = {
    catalogos: null,
    dependenciasCatalogos: {
        context: '',
        dependencies: [],
    },
    dependenciasCatalogosValidation: {
        context: '',
        missingDependencies: [],
    },
    municipioCombo: null,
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

export const municipioSlice = createSlice({
    initialState,
    name: 'municipio',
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
        setMunicipioCombo: (state, action: PayloadAction<_CatalogEntry>) => {
            state.municipioCombo = action.payload;
        },
        getSearchMunicipio: (_state, _payload: PayloadAction<_StateRequestParamsSearch>) => undefined,
        setSearchMunicipio: (state, action: PayloadAction<_ResponseApiData<_Municipio>>) => {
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
        addMunicipio: (_state, _action: PayloadAction<_SchemaMunicipio>) => undefined,
        updateMunicipio: (_state, _action: PayloadAction<_UpdateRequestCatalog<_SchemaMunicipio>>) =>
            undefined,
        deleteMunicipio: (_state, _action: PayloadAction<number>) => undefined,
        resetMunicipios: (state) => {
            state.municipioCombo = initialState.municipioCombo;
        },
    },
});

export const municipioActions = municipioSlice.actions;
