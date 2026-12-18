import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';

import type { _Indicacion, _IndicacionState } from 'models/administracion/catalogos/indicaciones';
import type { _SchemaIndicacion } from 'pages/administracion/catalogos/indicacion/schemaIndicacion';

const initialState: _IndicacionState = {
    indicacionesCombo: null,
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

export const indicacionSlice = createSlice({
    initialState,
    name: 'indicacion',
    reducers: {
        getSearchIndicacion: (_state, _payload: PayloadAction<_RequestParamsSearch>) => undefined,
        setSearchIndicacion: (state, action: PayloadAction<_ResponseApiData<_Indicacion>>) => {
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
        setIndicacionesCombo: (state, action: PayloadAction<_CatalogEntry>) => {
            state.indicacionesCombo = action.payload;
        },
        setCurrentPage: (state, action: PayloadAction<number>) => {
            state.response.data.info.currentPage = action.payload;
        },
        setPageSize: (state, action: PayloadAction<number>) => {
            state.response.data.info.pageSize = action.payload;
        },
        addIndicacion: (_state, _action: PayloadAction<_SchemaIndicacion>) => undefined,
        updateIndicacion: (
            _state,
            _action: PayloadAction<_UpdateRequestCatalog<_SchemaIndicacion>>,
        ) => undefined,
        deleteIndicacion: (_state, _action: PayloadAction<number>) => undefined,
    },
});

export const indicacionActions = indicacionSlice.actions;
