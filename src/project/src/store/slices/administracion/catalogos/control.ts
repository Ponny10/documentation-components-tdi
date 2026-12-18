import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type { _Control, _ControlState } from 'models/administracion/catalogos/control';
import type { _SchemaControl } from 'pages/controlDeCalidad/controles/schemaControl';
import type { _OrderColumnsRequest, _OrderColumnsResponse } from 'models/administracion/catalogos/baseCatalog';

const initialState: _ControlState = {
    combo: [],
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

export const controlSlice = createSlice({
    initialState,
    name: 'control',
    reducers: {
        getSearchControl: (_state, _payload: PayloadAction<_RequestParamsSearch>) => undefined,
        getComboControl: (_state) => undefined,
        setComboControl: (state, action: PayloadAction<{ label: string; value: string | number }[]>) => {
            state.combo = action.payload;
        },
        setSearchControl: (state, action: PayloadAction<_ResponseApiData<_Control>>) => {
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
        addControl: (_state, _action: PayloadAction<_SchemaControl>) => undefined,
        updateControl: (_state, _action: PayloadAction<_UpdateRequestCatalog<_SchemaControl>>) =>
            undefined,
        deleteControl: (_state, _action: PayloadAction<number>) => undefined,
    },
});

export const controlActions = controlSlice.actions;
