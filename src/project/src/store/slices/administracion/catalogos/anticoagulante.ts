import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type {
    _Anticoagulante,
    _AnticoagulanteState,
} from 'models/administracion/catalogos/anticoagulante';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import type { _SchemaAnticoagulante } from 'pages/administracion/catalogos/anticoagulante/schemaAnticoagulante';

const initialState: _AnticoagulanteState = {
    anticoagulanteCombo: null,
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

export const anticoagulanteSlice = createSlice({
    initialState,
    name: 'anticoagulante',
    reducers: {
        getSearchAnticoagulante: (_state, _payload: PayloadAction<_RequestParamsSearch>) =>
            undefined,
        setSearchAnticoagulante: (
            state,
            action: PayloadAction<_ResponseApiData<_Anticoagulante>>,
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
        addAnticoagulante: (_state, _action: PayloadAction<_SchemaAnticoagulante>) => undefined,
        updateAnticoagulante: (
            _state,
            _action: PayloadAction<_UpdateRequestCatalog<_SchemaAnticoagulante>>,
        ) => undefined,
        deleteAnticoagulante: (_state, _action: PayloadAction<number>) => undefined,
        setAnticoagulanteCombo: (state, action: PayloadAction<_CatalogEntry>) => {
            state.anticoagulanteCombo = action.payload;
        },
    },
});

export const anticoagulanteActions = anticoagulanteSlice.actions;
