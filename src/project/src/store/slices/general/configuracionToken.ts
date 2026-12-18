import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type {
    _OrderColumnsResponse,
    _OrderColumnsRequest,
} from 'models/administracion/catalogos/baseCatalog';

import type {
    _ConfiguracionTokenRequest,
    _ConfiguracionTokenResponse,
} from 'models/general/configuracionToken';
import type {
    _ConfiguracionToken,
    _ConfiguracionTokenState,
} from 'models/general/configuracionToken';
import type { _SchemaConfiguracionToken } from 'pages/dashboard/configuracionToken/schemaConfiguracionToken';

const initialState: _ConfiguracionTokenState = {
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

export const configuracionTokenSlice = createSlice({
    initialState,
    name: 'configuracionToken',
    reducers: {
        getConfiguracionToken: (_state, _payload: PayloadAction<_RequestParamsSearch>) => {},
        setSearchConfiguracionToken: (
            state,
            action: PayloadAction<_ResponseApiData<_ConfiguracionToken>>,
        ) => {
            state.response.data.info = action.payload.data.info;
            state.response.data.results = action.payload.data.results;
            state.response.metadata = action.payload.metadata;
        },
        getOrderColumns: (_state, _payload: PayloadAction<number>) => {},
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
        addConfiguracionToken: (_state, _payload: PayloadAction<_SchemaConfiguracionToken>) => {},
        updateConfiguracionToken: (
            _state,
            _payload: PayloadAction<_UpdateRequestCatalog<_SchemaConfiguracionToken>>,
        ) => {},
        deleteConfiguracionToken: (_state, _payload: PayloadAction<number>) => {},
    },
});

export const configuracionTokenActions = configuracionTokenSlice.actions;
