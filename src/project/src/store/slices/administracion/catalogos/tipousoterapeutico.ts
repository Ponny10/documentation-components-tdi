import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import type { _SchemaTipoUsoTerapeutico } from 'pages/administracion/catalogos/tipousoTerapeutico/schemaTipoUsoTerapeutico';
import type {
    _TipoUsoTerapeutico,
    _TipoUsoTerapeuticoState,
} from 'models/administracion/catalogos/tipousoterapeutico';

const initialState: _TipoUsoTerapeuticoState = {
    tipoUsoTerapeuticoCombo: null,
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

export const tipousoterapeuticoSlice = createSlice({
    initialState,
    name: 'tipoUsoTerapeutico',
    reducers: {
        setTipoUsoTerapeuticoCombo: (state, action: PayloadAction<_CatalogEntry>) => {
            state.tipoUsoTerapeuticoCombo = action.payload;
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
        getSearchTipoUsoTerapeutico: (_state, _payload: PayloadAction<_RequestParamsSearch>) =>
            undefined,
        setSearchTipoUsoTerapeutico: (
            state,
            action: PayloadAction<_ResponseApiData<_TipoUsoTerapeutico>>,
        ) => {
            state.response.data.info = action.payload.data.info;
            state.response.data.results = action.payload.data.results;
            state.response.metadata = action.payload.metadata;
        },
        setCurrentPage: (state, action: PayloadAction<number>) => {
            state.response.data.info.currentPage = action.payload;
        },
        setPageSize: (state, action: PayloadAction<number>) => {
            state.response.data.info.pageSize = action.payload;
        },
        addTipoUsoTerapeutico: (_state, _action: PayloadAction<_SchemaTipoUsoTerapeutico>) =>
            undefined,
        updateTipoUsoTerapeutico: (
            _state,
            _action: PayloadAction<_UpdateRequestCatalog<_SchemaTipoUsoTerapeutico>>,
        ) => undefined,
        deleteTipoUsoTerapeutico: (_state, _action: PayloadAction<number>) => undefined,
    },
});

export const tipoUsoTerapeuticoActions = tipousoterapeuticoSlice.actions;
