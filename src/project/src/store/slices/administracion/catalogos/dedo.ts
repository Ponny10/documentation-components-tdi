import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import type { _Dedo, _DedoState } from 'models/administracion/catalogos/dedos';
import type { _SchemaDedo } from 'pages/administracion/catalogos/dedo/schemaDedo';

const initialState: _DedoState = {
    dedosCombo: [],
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

export const dedoSlice = createSlice({
    initialState,
    name: 'dedo',
    reducers: {
        getDedosCombo: () => undefined,
        setDedosCombo: (state, action: PayloadAction<_ItemCatalog[]>) => {
            state.dedosCombo = action.payload;
        },
        getSearchDedo: (_state, _payload: PayloadAction<_RequestParamsSearch>) => undefined,
        setSearchDedo: (state, action: PayloadAction<_ResponseApiData<_Dedo>>) => {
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
        addDedo: (_state, _action: PayloadAction<_SchemaDedo>) => undefined,
        updateDedo: (_state, _action: PayloadAction<_UpdateRequestCatalog<_SchemaDedo>>) =>
            undefined,
        deleteDedo: (_state, _action: PayloadAction<number>) => undefined,
    },
});

export const dedoActions = dedoSlice.actions;
