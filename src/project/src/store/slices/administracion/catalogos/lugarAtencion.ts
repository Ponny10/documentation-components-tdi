import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';

import type {
    _LugarAtencion,
    _LugarAtencionState,
} from 'models/administracion/catalogos/lugarAtencion';
import type { _SchemaLugarAtencion } from 'pages/administracion/catalogos/lugarAtencion/schemaLugarAtencion';

const initialState: _LugarAtencionState = {
    lugarAtentcionCombo: null,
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

export const lugarAtencionSlice = createSlice({
    initialState,
    name: 'lugarAtencion',
    reducers: {
        getSearchLugarAtencion: (_state, _payload: PayloadAction<_RequestParamsSearch>) => undefined,
        setSearchLugarAtencion: (
            state,
            action: PayloadAction<_ResponseApiData<_LugarAtencion>>,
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
        setLugarAtencionCombo: (state, action: PayloadAction<_CatalogEntry>) => {
            state.lugarAtentcionCombo = action.payload;
        },
        setCurrentPage: (state, action: PayloadAction<number>) => {
            state.response.data.info.currentPage = action.payload;
        },
        setPageSize: (state, action: PayloadAction<number>) => {
            state.response.data.info.pageSize = action.payload;
        },
        addLugarAtencion: (_state, _action: PayloadAction<_SchemaLugarAtencion>) => undefined,
        updateLugarAtencion: (
            _state,
            _action: PayloadAction<_UpdateRequestCatalog<_SchemaLugarAtencion>>,
        ) => undefined,
        deleteLugarAtencion: (_state, _action: PayloadAction<number>) => undefined,
    },
});

export const lugarAtencionActions = lugarAtencionSlice.actions;
