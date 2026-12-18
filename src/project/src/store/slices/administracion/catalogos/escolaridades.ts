import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';

import type {
    _Escolaridad,
    _EscolaridadState,
} from 'models/administracion/catalogos/escolaridades';
import type { _SchemaEscolaridades } from 'pages/administracion/catalogos/escolaridades/schemaEscolaridades';

const initialState: _EscolaridadState = {
    escolaridadesCombo: null,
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

export const escolaridadSlice = createSlice({
    initialState,
    name: 'escolaridades',
    reducers: {
        getSearchEscolaridad: (_state, _payload: PayloadAction<_RequestParamsSearch>) => undefined,
        setSearchEscolaridad: (state, action: PayloadAction<_ResponseApiData<_Escolaridad>>) => {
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
        setEscolaridadesCombo: (state, action: PayloadAction<_CatalogEntry>) => {
            state.escolaridadesCombo = action.payload;
        },
        addEscolaridad: (_state, _action: PayloadAction<_SchemaEscolaridades>) => undefined,
        updateEscolaridad: (
            _state,
            _action: PayloadAction<_UpdateRequestCatalog<_SchemaEscolaridades>>,
        ) => undefined,
        deleteEscolaridad: (_state, _action: PayloadAction<number>) => undefined,
    },
});

export const escolaridadActions = escolaridadSlice.actions;
