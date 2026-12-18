import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';

import type { _Procedencia, _ProcedenciaState } from 'models/administracion/catalogos/procedencia';
import type { _SchemaProcedencia } from 'pages/administracion/catalogos/procedencia/schemaProcedencia';

const initialState: _ProcedenciaState = {
    procedenciaCombo: null,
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

export const procedenciaSlice = createSlice({
    initialState,
    name: 'procedencia',
    reducers: {
        getSearchProcedencia: (_state, _payload: PayloadAction<_RequestParamsSearch>) => undefined,
        setSearchProcedencia: (state, action: PayloadAction<_ResponseApiData<_Procedencia>>) => {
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
        addProcedencia: (_state, _action: PayloadAction<_SchemaProcedencia>) => undefined,
        updateProcedencia: (
            _state,
            _action: PayloadAction<_UpdateRequestCatalog<_SchemaProcedencia>>,
        ) => undefined,
        deleteProcedencia: (_state, _action: PayloadAction<number>) => undefined,
        setProcedenciaCombo: (state, action: PayloadAction<_CatalogEntry | null>) => {
            state.procedenciaCombo = action.payload;
        },
    },
});

export const procedenciaActions = procedenciaSlice.actions;
