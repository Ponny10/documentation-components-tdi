import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';

import type {
    _ConexionUnidadMedica,
    _ConexionUnidadMedicaState,
} from 'models/administracion/catalogos/conexionUnidadMedica';
import type { _SchemaConexionUnidadMedica } from 'pages/administracion/catalogos/conexionUnidadMedica/schemaConexionUnidadMedica';

const initialState: _ConexionUnidadMedicaState = {
    conexionUnidadMedicaCombo: null,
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

export const conexionUnidadMedicaSlice = createSlice({
    initialState,
    name: 'conexionUnidadMedica',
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
        getCatalogs: (_state, _action: PayloadAction<_CatalogValidationRequest>) => undefined,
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
        setConexionUnidadMedicaCombo: (state, action: PayloadAction<_CatalogEntry>) => {
            state.conexionUnidadMedicaCombo = action.payload;
        },
        getSearchConexionUnidadMedica: (_state, _action: PayloadAction<_RequestParamsSearch>) =>
            undefined,
        setSearchConexionUnidadMedica: (
            state,
            action: PayloadAction<_ResponseApiData<_ConexionUnidadMedica>>,
        ) => {
            state.response.data = action.payload.data;
            state.response.metadata = action.payload.metadata;
        },
        setCurrentPage: (state, action: PayloadAction<number>) => {
            state.response.data.info.currentPage = action.payload;
        },
        setPageSize: (state, action: PayloadAction<number>) => {
            state.response.data.info.pageSize = action.payload;
        },
        addConexionUnidadMedica: (_state, _action: PayloadAction<_SchemaConexionUnidadMedica>) =>
            undefined,
        updateConexionUnidadMedica: (
            _state,
            _action: PayloadAction<_UpdateRequestCatalog<_SchemaConexionUnidadMedica>>,
        ) => undefined,
        deleteConexionUnidadMedica: (_state, _action: PayloadAction<number>) => undefined,
    },
});

export const conexionUnidadMedicaActions = conexionUnidadMedicaSlice.actions;
