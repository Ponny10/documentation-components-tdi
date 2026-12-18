import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type { _ControlCodigo, _ControlCodigoState } from 'models/administracion/catalogos/controlCodigo';
import type { _SchemaControlCodigo } from 'pages/controlDeCalidad/controles/schemaControlCodigo';
import type { _OrderColumnsRequest, _OrderColumnsResponse } from 'models/administracion/catalogos/baseCatalog';

const initialState: _ControlCodigoState = {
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

export const controlCodigoSlice = createSlice({
    initialState,
    name: 'controlCodigo',
    reducers: {
        getSearchControlCodigo: (_state, _payload: PayloadAction<_RequestParamsSearch>) =>
            undefined,
        setSearchControlCodigo: (
            state,
            action: PayloadAction<_ResponseApiData<_ControlCodigo>>,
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
        addControlCodigo: (_state, _action: PayloadAction<_SchemaControlCodigo>) => undefined,
        updateControlCodigo: (
            _state,
            _action: PayloadAction<_UpdateRequestCatalog<_SchemaControlCodigo>>,
        ) => undefined,
        deleteControlCodigo: (_state, _action: PayloadAction<number>) => undefined,
    },
});

export const controlCodigoActions = controlCodigoSlice.actions;
