import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import type { _Pais, _PaisState } from 'models/administracion/catalogos/pais';
import type { _SchemaPais } from 'pages/administracion/catalogos/pais/schemaPais';

const initialState: _PaisState = {
    orderColumns: [],
    paisCombo: null,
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

export const paisSlice = createSlice({
    initialState,
    name: 'pais',
    reducers: {
        setPaisCombo: (state, action: PayloadAction<_CatalogEntry>) => {
            state.paisCombo = action.payload;
        },
        getSearchPais: (_state, _payload: PayloadAction<_RequestParamsSearch>) => undefined,
        setSearchPais: (state, action: PayloadAction<_ResponseApiData<_Pais>>) => {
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
        addPais: (_state, _action: PayloadAction<_SchemaPais>) => undefined,
        updatePais: (_state, _action: PayloadAction<_UpdateRequestCatalog<_SchemaPais>>) => undefined,
        deletePais: (_state, _action: PayloadAction<number>) => undefined,
    },
});

export const paisActions = paisSlice.actions;
