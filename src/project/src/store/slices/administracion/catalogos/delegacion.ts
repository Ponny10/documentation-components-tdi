import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import type { _Delegacion, _DelegacionState } from 'models/administracion/catalogos/delegaciones';
import type { _SchemaDelegacion } from 'pages/administracion/catalogos/delegacion/schemaDelegacion';

const initialState: _DelegacionState = {
    delegacionCombo: null,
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

export const delegacionSlice = createSlice({
    initialState,
    name: 'delegacion',
    reducers: {
        getSearchDelegacion: (_state, _payload: PayloadAction<_RequestParamsSearch>) => undefined,
        setSearchDelegacion: (state, action: PayloadAction<_ResponseApiData<_Delegacion>>) => {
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
        setDelegacionCombo: (state, action: PayloadAction<_CatalogEntry>) => {
            state.delegacionCombo = action.payload;
        },
        setCurrentPage: (state, action: PayloadAction<number>) => {
            state.response.data.info.currentPage = action.payload;
        },
        setPageSize: (state, action: PayloadAction<number>) => {
            state.response.data.info.pageSize = action.payload;
        },
        addDelegacion: (_state, _action: PayloadAction<_SchemaDelegacion>) => undefined,
        updateDelegacion: (
            _state,
            _action: PayloadAction<_UpdateRequestCatalog<_SchemaDelegacion>>,
        ) => undefined,
        deleteDelegacion: (_state, _action: PayloadAction<number>) => undefined,
    },
});

export const delegacionActions = delegacionSlice.actions;
