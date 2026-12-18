import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';

import type {
    _Componente,
    _ComponenteCompatibilidad,
    _ComponenteState,
    _DeleteCompatibilidadRequest,
    _RequestCompatibilidad,
} from 'models/administracion/catalogos/componente';
import type { _SchemaComponente } from 'pages/administracion/catalogos/componente/schemaComponente';

const initialState: _ComponenteState = {
    catalogos: null,
    compatibilidades: [],
    compatibilidadesLoading: false,
    grupoSanguinio: [],
    dependenciasCatalogos: {
        context: '',
        dependencies: [],
    },
    dependenciasCatalogosValidation: {
        context: '',
        missingDependencies: [],
    },
    componentes: null,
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

export const componenteSlice = createSlice({
    initialState,
    name: 'componente',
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
        setComponentes: (state, action: PayloadAction<_CatalogEntry>) => {
            state.componentes = action.payload;
        },
        getGrupoSanguinio: () => undefined,
        setGrupoSanguinio: (state, action: PayloadAction<_ItemCatalog[]>) => {
            state.grupoSanguinio = action.payload;
        },
        getSearchComponente: (_state, _payload: PayloadAction<_RequestParamsSearch>) => undefined,
        setSearchComponente: (state, action: PayloadAction<_ResponseApiData<_Componente>>) => {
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
        addComponente: (_state, _action: PayloadAction<_SchemaComponente>) => undefined,
        updateComponente: (
            _state,
            _action: PayloadAction<_UpdateRequestCatalog<_SchemaComponente>>,
        ) => undefined,
        deleteComponente: (_state, _action: PayloadAction<number>) => undefined,
        getCompatibilidades: (
            state,
            _action: PayloadAction<number>,
        ) => {
            state.compatibilidadesLoading = true;
        },
        setCompatibilidades: (state, action: PayloadAction<_ComponenteCompatibilidad[]>) => {
            state.compatibilidades = action.payload;
            state.compatibilidadesLoading = false;
        },
        addCompatibilidad: (_state, _action: PayloadAction<_RequestCompatibilidad>) => undefined,
        deleteCompatibilidad: (
            _state,
            _action: PayloadAction<_DeleteCompatibilidadRequest>,
        ) => undefined,
    },
});

export const componenteActions = componenteSlice.actions;
