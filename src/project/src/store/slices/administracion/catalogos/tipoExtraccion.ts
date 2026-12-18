import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import type { _SchemaTipoExtraccion } from 'pages/administracion/catalogos/tipoExtraccion/schemaTipoExtraccion';
import type {
    _TipoExtraccion,
    _TipoExtraccionState,
} from 'models/administracion/catalogos/tipoExtraccion';

const initialState: _TipoExtraccionState = {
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
    tipoExtraccionCombo: null,
};

export const tipoExtraccionSlice = createSlice({
    initialState,
    name: 'tipoExtraccion',
    reducers: {
        getSearchTipoExtraccion: (_state, _payload: PayloadAction<_RequestParamsSearch>) =>
            undefined,
        setSearchTipoExtraccion: (
            state,
            action: PayloadAction<_ResponseApiData<_TipoExtraccion>>,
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
        addTipoExtraccion: (_state, _action: PayloadAction<_SchemaTipoExtraccion>) => undefined,
        updateTipoExtraccion: (
            _state,
            _action: PayloadAction<_UpdateRequestCatalog<_SchemaTipoExtraccion>>,
        ) => undefined,
        deleteTipoExtraccion: (_state, _action: PayloadAction<number>) => undefined,
        setTipoExtraccionCombo: (state, action: PayloadAction<_CatalogEntry>) => {
            state.tipoExtraccionCombo = action.payload;
        },
    },
});

export const tipoExtraccionActions = tipoExtraccionSlice.actions;
