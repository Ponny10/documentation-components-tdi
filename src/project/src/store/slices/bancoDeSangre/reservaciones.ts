import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import type { _Reservacion, _ReservacionState } from 'models/bancoDeSangre/reservaciones';
import type { _SchemaReservaciones } from 'pages/bancoDeSangre/reservaciones/schemaReservaciones';

const initialState: _ReservacionState = {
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
    loading: {
        search: false,
    },
};

export const reservacionesSlice = createSlice({
    initialState,
    name: 'reservaciones',
    reducers: {
        getSearchReservaciones: (_state, _payload: PayloadAction<_RequestParamsSearch>) =>
            undefined,
        setSearchReservaciones: (state, action: PayloadAction<_ResponseApiData<_Reservacion>>) => {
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
        addReservacion: (_state, _payload: PayloadAction<_SchemaReservaciones>) => {},
        updateReservacion: (
            _state,
            _payload: PayloadAction<_UpdateRequestCatalog<_SchemaReservaciones>>,
        ) => {},
        deleteReservacion: (_state, _payload: PayloadAction<number>) => {},
        setLoading: (
            state,
            action: PayloadAction<{ key: keyof _ReservacionState['loading']; value: boolean }>,
        ) => {
            state.loading[action.payload.key] = action.payload.value;
        },
    },
});

export const reservacionesActions = reservacionesSlice.actions;
