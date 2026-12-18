import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type {
    _ConsultaExternaIngreso,
    _ConsultaExternaIngresoSearchRequest,
    _ConsultaExternaIngresoState,
} from 'models/consultaExterna/consultaExternaIngreso';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';

const initialState: _ConsultaExternaIngresoState = {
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

export const consultaExternaIngresoSlice = createSlice({
    initialState,
    name: 'consultaExternaIngreso',
    reducers: {
        getCatalogDependencies: (_state, _action: PayloadAction<string>) => undefined,
        setCatalogDependencies: (state, action: PayloadAction<_CatalogDependencies>) => {
            state.dependenciasCatalogos = action.payload;
        },
        getCatalogDependenciesValidation: (
            _state,
            _action: PayloadAction<_CatalogValidationRequest>,
        ) => undefined,
        setCatalogDependenciesValidation: (
            state,
            action: PayloadAction<_CatalogValidationResponse>,
        ) => {
            state.dependenciasCatalogosValidation = action.payload;
        },
        getCatalogs: (_state, _action: PayloadAction<_CatalogValidationRequest>) => undefined,
        getSearchConsultaExternaIngreso: (
            _state,
            _action: PayloadAction<_ConsultaExternaIngresoSearchRequest>,
        ) => undefined,
        setSearchConsultaExternaIngreso: (
            state,
            action: PayloadAction<_ResponseApiData<_ConsultaExternaIngreso>>,
        ) => {
            state.response = action.payload;
        },
        getOrderColumns: (_state, _action: PayloadAction<number>) => undefined,
        setOrderColumns: (state, action: PayloadAction<_OrderColumnsResponse[]>) => {
            state.orderColumns = action.payload;
        },
        updateOrderColumnsVisibility: (
            state,
            action: PayloadAction<{ id: number; visible: boolean }>,
        ) => {
            const { id, visible } = action.payload;
            state.orderColumns = state.orderColumns.map((column) =>
                column.vistaColumnaId === id ? { ...column, visible } : column,
            );
        },
        setUpdatetOrderColumns: (_state, _action: PayloadAction<_OrderColumnsRequest[]>) =>
            undefined,
        setCurrentPage: (state, action: PayloadAction<number>) => {
            state.response.data.info.currentPage = action.payload;
        },
        setPageSize: (state, action: PayloadAction<number>) => {
            state.response.data.info.pageSize = action.payload;
        },
    },
});

export const consultaExternaIngresoActions = consultaExternaIngresoSlice.actions;
