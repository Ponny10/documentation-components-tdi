import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type {
    _ControlMascara,
    _ControlMascaraState,
} from 'models/administracion/catalogos/controlMascara';
import type { _SchemaControlMascara } from 'pages/administracion/catalogos/controlMascara/schemaControlMascara';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';

const initialState: _ControlMascaraState = {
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

export const controlmascaraSlice = createSlice({
    initialState,
    name: 'controlmascara',
    reducers: {
        getSearchControlMascara: (_state, _payload: PayloadAction<_RequestParamsSearch>) => undefined,
        setSearchControlMascara: (
            state,
            action: PayloadAction<_ResponseApiData<_ControlMascara>>,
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
        addControlMascara: (_state, _action: PayloadAction<_SchemaControlMascara>) => undefined,
        updateControlMascara: (
            _state,
            _action: PayloadAction<_UpdateRequestCatalog<_SchemaControlMascara>>,
        ) => undefined,
        deleteControlMascara: (_state, _action: PayloadAction<number>) => undefined,
    },
});

export const controlMascaraActions = controlmascaraSlice.actions;
