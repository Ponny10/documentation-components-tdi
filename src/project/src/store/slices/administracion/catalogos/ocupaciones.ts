import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type {
    _OrderColumnsResponse,
    _OrderColumnsRequest,
} from 'models/administracion/catalogos/baseCatalog';

import type { _Ocupacion, _OcupacionState } from 'models/administracion/catalogos/ocupaciones';
import type { _SchemaOcupacion } from 'pages/administracion/catalogos/ocupaciones/schemaOcupacion';

const initialState: _OcupacionState = {
    ocupacionesCombo: null,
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

export const ocupacionSlice = createSlice({
    initialState,
    name: 'ocupaciones',
    reducers: {
        getSearchOcupacion: (_state, _payload: PayloadAction<_RequestParamsSearch>) => undefined,
        setSearchOcupacion: (state, action: PayloadAction<_ResponseApiData<_Ocupacion>>) => {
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
        addOcupacion: (_state, _action: PayloadAction<_SchemaOcupacion>) => undefined,
        updateOcupacion: (_state, _action: PayloadAction<_UpdateRequestCatalog<_SchemaOcupacion>>) =>
            undefined,
        deleteOcupacion: (_state, _action: PayloadAction<number>) => undefined,
        setOcupacionesCombo: (state, action: PayloadAction<_CatalogEntry>) => {
            state.ocupacionesCombo = action.payload;
        },
    },
});

export const ocupacionActions = ocupacionSlice.actions;
