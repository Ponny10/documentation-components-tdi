import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type {
    _Devoluciones,
    _DevolucionesState,
} from 'models/administracion/catalogos/devoluciones';
import type { _SchemaDevoluciones } from 'pages/administracion/catalogos/devoluciones/schemaDevoluciones';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';

const initialState: _DevolucionesState = {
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

export const devolucionesSlice = createSlice({
    initialState,
    name: 'devoluciones',
    reducers: {
        getSearchDevolucion: (_state, _payload: PayloadAction<_RequestParamsSearch>) => undefined,
        setSearchDevolucion: (state, action: PayloadAction<_ResponseApiData<_Devoluciones>>) => {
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
        addDevolucion: (_state, _action: PayloadAction<_SchemaDevoluciones>) => undefined,
        updateDevolucion: (
            _state,
            _action: PayloadAction<_UpdateRequestCatalog<_SchemaDevoluciones>>,
        ) => undefined,
        deleteDevolucion: (_state, _action: PayloadAction<number>) => undefined,
    },
});

export const devolucionesActions = devolucionesSlice.actions;
