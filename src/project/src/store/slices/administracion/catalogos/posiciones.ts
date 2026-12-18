import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import type { _Posicion, _PosicionState } from 'models/administracion/catalogos/posiciones';
import type { _SchemaPosicion } from 'pages/administracion/catalogos/posiciones/schemaPosicion';

const initialState: _PosicionState = {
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

export const posicionesSlice = createSlice({
    initialState,
    name: 'posiciones',
    reducers: {
        getSearchPosicion: (_state, _action: PayloadAction<_RequestParamsSearch>) => undefined,
        setSearchPosicion: (state, action: PayloadAction<_ResponseApiData<_Posicion>>) => {
            state.response = action.payload;
        },
        getOrderColumns: (_state, _action: PayloadAction<number>) => undefined,
        setOrderColumns: (state, action: PayloadAction<_OrderColumnsResponse[]>) => {
            state.orderColumns = action.payload;
        },
        updateOrderColumnsVisibility: (
            state,
            action: PayloadAction<{ id: number; visible: boolean }>,
        ) => {
            state.orderColumns = state.orderColumns.map((column) =>
                column.vistaColumnaId === action.payload.id
                    ? { ...column, visible: action.payload.visible }
                    : column,
            );
        },
        setUpdatetOrderColumns: (_state, _action: PayloadAction<_OrderColumnsRequest[]>) =>
            undefined,
        setCurrentPage: (state, action: PayloadAction<number>) => {
            state.response.data.info.currentPage = action.payload;
        },
        setPageSize: (state, action: PayloadAction<number>) => {
            state.response.data.info.pageSize = action.payload;
        },
        addPosicion: (_state, _action: PayloadAction<_SchemaPosicion>) => undefined,
        updatePosicion: (_state, _action: PayloadAction<_UpdateRequestCatalog<_SchemaPosicion>>) =>
            undefined,
        deletePosicion: (_state, _action: PayloadAction<number>) => undefined,
    },
});

export const posicionesActions = posicionesSlice.actions;
