import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type { _IngresoState, _RequestIngreso, _ResponseApiIngreso } from 'models/dashboard/ingreso';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import type {
    _ReportsAvailablesResponse,
    _ReprintLabelsDonadorRequest,
    _ReprintLabelsIngresoRequest,
} from 'models/general/reports';

const initialState: _IngresoState = {
    orderColumns: [],
    reportsAvailables: {
        reportes: [],
        total: 0,
    },
    reportsDonadorAvailables: {
        reportes: [],
        total: 0,
    },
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
    loading: true,
};

export const ingresosSlice = createSlice({
    name: 'ingreso',
    initialState,
    reducers: {
        getIngresos: (_state, _action: PayloadAction<_RequestIngreso>) => undefined,
        setIngresos: (state, action: PayloadAction<_ResponseApiIngreso>) => {
            state.response.data.info = action.payload.data.info;
            state.response.data.info.currentPage = Math.max(
                action.payload.data.info.currentPage,
                1,
            );
            state.response.data.results = action.payload.data.results;
        },
        setIngresosLoading: (state, action: PayloadAction<boolean>) => {
            state.loading = action.payload;
        },
        getOrderColumns: (_state, _payload: PayloadAction<number>) => undefined,
        setOrderColumns: (state, action: PayloadAction<_OrderColumnsResponse[]>) => {
            state.orderColumns = action.payload;
        },
        setCurrentPage: (state, action: PayloadAction<number>) => {
            state.response.data.info.currentPage = Math.max(action.payload, 1);
        },
        setPageSize: (state, action: PayloadAction<number>) => {
            state.response.data.info.pageSize = action.payload;
        },
        getReportsAvailables: (_state, _action: PayloadAction<number | undefined>) => undefined,
        setReportsAvailables: (state, action: PayloadAction<_ReportsAvailablesResponse>) => {
            state.reportsAvailables = action.payload;
        },
        reprintLabelsIngreso: (_state, _action: PayloadAction<_ReprintLabelsIngresoRequest>) =>
            undefined,
        getDonadorReportsAvailables: (_state, _action: PayloadAction<number>) => undefined,
        reprintLabelsDonador: (_state, _action: PayloadAction<_ReprintLabelsDonadorRequest>) =>
            undefined,
        updateOrderColumnsVisibility: (
            state,
            action: PayloadAction<{ id: number; visible: boolean }>,
        ) => {
            const { id, visible } = action.payload;
            state.orderColumns = state.orderColumns.map((col) =>
                col.vistaColumnaId === id ? { ...col, visible } : col,
            );
        },
        setUpdateOrderColumns: (_state, _payload: PayloadAction<_OrderColumnsRequest[]>) =>
            undefined,
    },
});

export const ingresosActions = ingresosSlice.actions;
