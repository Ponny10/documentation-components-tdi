import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import type { _Rack, _RackRequest, _RackState } from 'models/administracion/catalogos/racks';

const initialState: _RackState = {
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
    rackPosiciones: [],
    saveSucceeded: false,
    selectedRack: null,
};

export const racksSlice = createSlice({
    initialState,
    name: 'racks',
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
        getSearchRack: (_state, _action: PayloadAction<_RequestParamsSearch>) => undefined,
        setSearchRack: (state, action: PayloadAction<_ResponseApiData<_Rack>>) => {
            state.response = action.payload;
        },
        getRackById: (_state, _action: PayloadAction<number>) => undefined,
        setRackById: (state, action: PayloadAction<_Rack | null>) => {
            state.selectedRack = action.payload;
        },
        setRackPosiciones: (state, action: PayloadAction<string[]>) => {
            state.rackPosiciones = action.payload;
        },
        addRackPosicion: (state, action: PayloadAction<string>) => {
            state.rackPosiciones.push(action.payload);
        },
        removeRackPosicion: (state, action: PayloadAction<string>) => {
            state.rackPosiciones = state.rackPosiciones.filter((item) => item !== action.payload);
        },
        getOrderColumns: (_state, _action: PayloadAction<number>) => undefined,
        setOrderColumns: (state, action: PayloadAction<_OrderColumnsResponse[]>) => {
            state.orderColumns = action.payload;
        },
        updateOrderColumnsVisibility: (
            state,
            action: PayloadAction<{ id: number; visible: boolean }>,
        ) => {
            state.orderColumns = state.orderColumns.map((column) =>
                column.vistaColumnaId === action.payload.id
                    ? { ...column, visible: action.payload.visible }
                    : column,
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
        addRack: (state, _action: PayloadAction<_RackRequest>) => {
            state.saveSucceeded = false;
        },
        updateRack: (state, _action: PayloadAction<_UpdateRequestCatalog<_RackRequest>>) => {
            state.saveSucceeded = false;
        },
        deleteRack: (_state, _action: PayloadAction<number>) => undefined,
        setSaveSucceeded: (state, action: PayloadAction<boolean>) => {
            state.saveSucceeded = action.payload;
        },
    },
});

export const racksActions = racksSlice.actions;
