import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type {
    _UnidadMedida,
    _UnidadMedidaState,
} from 'models/administracion/catalogos/unidadMedida';
import type { _SchemaUnidadMedida } from 'pages/administracion/catalogos/unidadMedida/schemaUnidadMedida';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';

const initialState: _UnidadMedidaState = {
    unidadMedidas: null,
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

export const unidadMedidaSlice = createSlice({
    initialState,
    name: 'unidadMedida',
    reducers: {
        setUnidadMedidas: (state, action: PayloadAction<_CatalogEntry>) => {
            state.unidadMedidas = action.payload;
        },
        getSearchUnidadMedida: (_state, _payload: PayloadAction<_RequestParamsSearch>) => undefined,
        setSearchUnidadMedida: (state, action: PayloadAction<_ResponseApiData<_UnidadMedida>>) => {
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
        setUnidadMedidaCombo: (state, action: PayloadAction<_CatalogEntry>) => {
            state.unidadMedidas = action.payload;
        },
        setCurrentPage: (state, action: PayloadAction<number>) => {
            state.response.data.info.currentPage = action.payload;
        },
        setPageSize: (state, action: PayloadAction<number>) => {
            state.response.data.info.pageSize = action.payload;
        },
        addUnidadMedida: (_state, _action: PayloadAction<_SchemaUnidadMedida>) => undefined,
        updateUnidadMedida: (
            _state,
            _action: PayloadAction<_UpdateRequestCatalog<_SchemaUnidadMedida>>,
        ) => undefined,
        deleteUnidadMedida: (_state, _action: PayloadAction<number>) => undefined,
    },
});

export const unidadMedidaActions = unidadMedidaSlice.actions;
