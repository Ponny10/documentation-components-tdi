import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import type { _Convenio, _ConvenioState } from 'models/administracion/catalogos/convenio';
import type { _SchemaAnticoagulante } from 'pages/administracion/catalogos/anticoagulante/schemaAnticoagulante';
import type { _SchemaConvenio } from 'pages/administracion/catalogos/convenio/schemaConvenio';

const initialState: _ConvenioState = {
    convenioCombo: null,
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

export const convenioSlice = createSlice({
    initialState,
    name: 'convenio',
    reducers: {
        getSearchConvenio: (_state, _payload: PayloadAction<_RequestParamsSearch>) => undefined,
        setSearchConvenio: (state, action: PayloadAction<_ResponseApiData<_Convenio>>) => {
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
        setConvenio: (state, action: PayloadAction<_CatalogEntry>) => {
            state.convenioCombo = action.payload;
        },
        addConvenio: (_state, _action: PayloadAction<_SchemaConvenio>) => undefined,
        updateConvenio: (_state, _action: PayloadAction<_UpdateRequestCatalog<_SchemaConvenio>>) =>
            undefined,
        deleteConvenio: (_state, _action: PayloadAction<number>) => undefined,
        setConvenioCombo: (state, action: PayloadAction<_CatalogEntry>) => {
            state.convenioCombo = action.payload;
        },
    },
});

export const convenioActions = convenioSlice.actions;
