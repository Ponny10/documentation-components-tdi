import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import type { _Mascara, _MascaraState } from 'models/administracion/catalogos/mascara';
import type { _SchemaMascara } from 'pages/administracion/catalogos/mascara/schemaMascara';

const initialState: _MascaraState = {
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

export const mascaraSlice = createSlice({
    initialState,
    name: 'mascara',
    reducers: {
        getSearchMascara: (_state, _payload: PayloadAction<_RequestParamsSearch>) => undefined,
        setSearchMascara: (state, action: PayloadAction<_ResponseApiData<_Mascara>>) => {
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
        addMascara: (_state, _action: PayloadAction<_SchemaMascara>) => undefined,
        updateMascara: (_state, _action: PayloadAction<_UpdateRequestCatalog<_SchemaMascara>>) =>
            undefined,
        deleteMascara: (_state, _action: PayloadAction<number>) => undefined,
    },
});

export const mascaraActions = mascaraSlice.actions;
