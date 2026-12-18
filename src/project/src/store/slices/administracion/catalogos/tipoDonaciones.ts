import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import type {
    _TipoDonacion,
    _TipoDonacionState,
} from 'models/administracion/catalogos/tiposDonacion';
import type { _SchemaTipoDonacion } from 'pages/administracion/catalogos/tipoDonaciones/schemaTipoDonacion';

const initialState: _TipoDonacionState = {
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
    tipoDonacionCombo: null,
};

export const tipoDonacionSlice = createSlice({
    initialState,
    name: 'tipoDonacion',
    reducers: {
        getSearchTipoDonaciones: (_state, _payload: PayloadAction<_RequestParamsSearch>) =>
            undefined,
        setSearchTipoDonaciones: (
            state,
            action: PayloadAction<_ResponseApiData<_TipoDonacion>>,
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
        addTipoDonacion: (_state, _action: PayloadAction<_SchemaTipoDonacion>) => undefined,
        updateTipoDonacion: (
            _state,
            _action: PayloadAction<_UpdateRequestCatalog<_SchemaTipoDonacion>>,
        ) => undefined,
        deleteTipoDonacion: (_state, _action: PayloadAction<number>) => undefined,
        setTipoDonacionCombo: (state, action: PayloadAction<_CatalogEntry>) => {
            state.tipoDonacionCombo = action.payload;
        },
    },
});

export const tipoDonacionActions = tipoDonacionSlice.actions;
