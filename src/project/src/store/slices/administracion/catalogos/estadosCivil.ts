import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';

import type { _EstadoCivil, _EstadoCivilState } from 'models/administracion/catalogos/estadosCivil';
import type { _SchemaEstadoCivil } from 'pages/administracion/catalogos/estadosCivil/schemaEstadoCivil';

const initialState: _EstadoCivilState = {
    estadosCivilesCombo: null,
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

export const estadosCivilSlice = createSlice({
    initialState,
    name: 'estadosCivil',
    reducers: {
        getSearchEstadoCivil: (_state, _payload: PayloadAction<_RequestParamsSearch>) => undefined,
        setSearchEstadoCivil: (state, action: PayloadAction<_ResponseApiData<_EstadoCivil>>) => {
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
        addEstadoCivil: (_state, _action: PayloadAction<_SchemaEstadoCivil>) => undefined,
        updateEstadoCivil: (
            _state,
            _action: PayloadAction<_UpdateRequestCatalog<_SchemaEstadoCivil>>,
        ) => undefined,
        deleteEstadoCivil: (_state, _action: PayloadAction<number>) => undefined,
        setEstadosCivilesCombo: (state, action: PayloadAction<_CatalogEntry>) => {
            state.estadosCivilesCombo = action.payload;
        },
    },
});

export const estadosCivilActions = estadosCivilSlice.actions;
