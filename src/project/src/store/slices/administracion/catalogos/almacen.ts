import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import type { _Almacen, _AlmacenState } from 'models/administracion/catalogos/almacen';
import type { _SchemaAlmacen } from 'pages/administracion/catalogos/almacen/schemaAlmacen';

const initialState: _AlmacenState = {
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

export const almacenSlice = createSlice({
    initialState,
    name: 'almacen',
    reducers: {
        getSearchAlmacen: (_state, _payload: PayloadAction<_RequestParamsSearch>) => undefined,
        setSearchAlmacen: (state, action: PayloadAction<_ResponseApiData<_Almacen>>) => {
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
        addAlmacen: (_state, _payload: PayloadAction<_SchemaAlmacen>) => undefined,
        updateAlmacen: (_state, _payload: PayloadAction<_UpdateRequestCatalog<_SchemaAlmacen>>) =>
            undefined,
        deleteAlmacen: (_state, _payload: PayloadAction<number>) => undefined,
    },
});

export const almacenActions = almacenSlice.actions;
