import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type { _Parentesco, _ParentescoState } from 'models/administracion/catalogos/parentesco';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import type { _SchemaParentesco } from 'pages/administracion/catalogos/parentescos/schemaParentesco';

const initialState: _ParentescoState = {
    parentescosCombo: null,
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

export const parentescoSlice = createSlice({
    initialState,
    name: 'parentesco',
    reducers: {
        getSearchParentesco: (_state, _payload: PayloadAction<_RequestParamsSearch>) => undefined,
        setSearchParentesco: (state, action: PayloadAction<_ResponseApiData<_Parentesco>>) => {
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
        addParentesco: (_state, _action: PayloadAction<_SchemaParentesco>) => undefined,
        updateParentesco: (
            _state,
            _action: PayloadAction<_UpdateRequestCatalog<_SchemaParentesco>>,
        ) => undefined,
        deleteParentesco: (_state, _action: PayloadAction<number>) => undefined,
        setParentescoCombo: (state, action: PayloadAction<_CatalogEntry>) => {
            state.parentescosCombo = action.payload;
        },
    },
});

export const parentescoActions = parentescoSlice.actions;
