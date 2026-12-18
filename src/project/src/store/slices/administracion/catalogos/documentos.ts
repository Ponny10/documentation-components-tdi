import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';

import type { _Documento, _DocumentoState } from 'models/administracion/catalogos/documentos';
import type { _SchemaDocument } from 'pages/administracion/catalogos/documentos/schemaDocument';

const initialState: _DocumentoState = {
    documentosCombo: null,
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

export const documentosSlice = createSlice({
    initialState,
    name: 'documentos',
    reducers: {
        getSearchDocument: (_state, _payload: PayloadAction<_RequestParamsSearch>) => undefined,
        setSearchDocument: (state, action: PayloadAction<_ResponseApiData<_Documento>>) => {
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
        setDocumentosCombo: (state, action: PayloadAction<_CatalogEntry>) => {
            state.documentosCombo = action.payload;
        },
        addDocument: (_state, _action: PayloadAction<_SchemaDocument>) => undefined,
        updateDocument: (_state, _action: PayloadAction<_UpdateRequestCatalog<_SchemaDocument>>) =>
            undefined,
        deleteDocument: (_state, _action: PayloadAction<number>) => undefined,
    },
});

export const documentosActions = documentosSlice.actions;
