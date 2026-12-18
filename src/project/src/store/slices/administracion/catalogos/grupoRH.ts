import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';

import type { _GrupoRH, _GrupoRHState } from 'models/administracion/catalogos/grupoRH';
import type { _SchemaGrupoRH } from 'pages/administracion/catalogos/grupoRH/schemaGrupoRH';

const initialState: _GrupoRHState = {
    grupoRhCombo: null,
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

export const grupoRHSlice = createSlice({
    initialState,
    name: 'grupoRH',
    reducers: {
        getSearchGrupoRH: (_state, _payload: PayloadAction<_RequestParamsSearch>) => undefined,
        setSearchGrupoRH: (state, action: PayloadAction<_ResponseApiData<_GrupoRH>>) => {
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
        addGrupoRH: (_state, _action: PayloadAction<_SchemaGrupoRH>) => undefined,
        updateGrupoRH: (_state, _action: PayloadAction<_UpdateRequestCatalog<_SchemaGrupoRH>>) =>
            undefined,
        deleteGrupoRH: (_state, _action: PayloadAction<number>) => undefined,
        setGrupoRHCombo: (state, action: PayloadAction<_CatalogEntry>) => {
            state.grupoRhCombo = action.payload;
        },
    },
});

export const grupoRHActions = grupoRHSlice.actions;
