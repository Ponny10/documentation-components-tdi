import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import type {
    _ArticulosInsumo,
    _ArticulosInsumoState,
} from 'models/administracion/catalogos/articulosInsumo';
import type { _SchemaArticulosInsumo } from 'pages/administracion/catalogos/articulosInsumo/schemaArticulosInsumo';

const initialState: _ArticulosInsumoState = {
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

export const articulosInsumoSlice = createSlice({
    initialState,
    name: 'articulosInsumo',
    reducers: {
        getSearchArticulosInsumo: (_state, _payload: PayloadAction<_RequestParamsSearch>) =>
            undefined,
        setSearchArticulosInsumo: (
            state,
            action: PayloadAction<_ResponseApiData<_ArticulosInsumo>>,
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
        addArticulosInsumo: (_state, _payload: PayloadAction<_SchemaArticulosInsumo>) =>
            undefined,
        updateArticulosInsumo: (
            _state,
            _payload: PayloadAction<_UpdateRequestCatalog<_SchemaArticulosInsumo>>,
        ) => undefined,
        deleteArticulosInsumo: (_state, _payload: PayloadAction<number>) => undefined,
    },
});

export const articulosInsumoActions = articulosInsumoSlice.actions;
