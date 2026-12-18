import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type {
    _ResultadoCalidad,
    _ResultadoCalidadState,
} from 'models/administracion/catalogos/resultadoCalidad';
import type { _SchemaResultadoCalidad } from 'pages/controlDeCalidad/controles/schemaResultadoCalidad';
import type { _OrderColumnsRequest, _OrderColumnsResponse } from 'models/administracion/catalogos/baseCatalog';

const initialState: _ResultadoCalidadState = {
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

export const resultadoCalidadSlice = createSlice({
    initialState,
    name: 'resultadoCalidad',
    reducers: {
        getSearchResultadoCalidad: (_state, _payload: PayloadAction<_RequestParamsSearch>) =>
            undefined,
        setSearchResultadoCalidad: (
            state,
            action: PayloadAction<_ResponseApiData<_ResultadoCalidad>>,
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
        addResultadoCalidad: (_state, _action: PayloadAction<_SchemaResultadoCalidad>) =>
            undefined,
        updateResultadoCalidad: (
            _state,
            _action: PayloadAction<_UpdateRequestCatalog<_SchemaResultadoCalidad>>,
        ) => undefined,
        deleteResultadoCalidad: (_state, _action: PayloadAction<number>) => undefined,
    },
});

export const resultadoCalidadActions = resultadoCalidadSlice.actions;
