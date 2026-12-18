import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type { _Religion, _ReligionesState } from 'models/administracion/catalogos/religiones';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import type { _SchemaReligion } from 'pages/administracion/catalogos/religiones/schemaReligiones';

const initialState: _ReligionesState = {
    religionesCombo: null,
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

export const religionesSlice = createSlice({
    initialState,
    name: 'religiones',
    reducers: {
        getSearchReligiones: (_state, _payload: PayloadAction<_RequestParamsSearch>) => undefined,
        setSearchReligiones: (state, action: PayloadAction<_ResponseApiData<_Religion>>) => {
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
        addReligion: (_state, _action: PayloadAction<_SchemaReligion>) => undefined,
        updateReligion: (_state, _action: PayloadAction<_UpdateRequestCatalog<_SchemaReligion>>) =>
            undefined,
        deleteReligion: (_state, _action: PayloadAction<number>) => undefined,
        setReligionesCombo: (state, action: PayloadAction<_CatalogEntry>) => {
            state.religionesCombo = action.payload;
        },
    },
});

export const religionActions = religionesSlice.actions;
