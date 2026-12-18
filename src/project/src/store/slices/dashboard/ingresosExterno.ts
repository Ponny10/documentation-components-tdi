import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type {
    _IngresoExterno,
    _IngresosExternoRequest,
    _IngresosExternoResponse,
    _IngresosExternoState,
} from 'models/dashboard/ingresosExterno';

const initialState: _IngresosExternoState = {
    response: {
        data: {
            info: {
                count: 0,
                pages: 1,
                currentPage: 1,
                pageSize: 10,
                next: '',
                prev: '',
            },
            results: [],
        },
    },
    selectedIngreso: null,
};

export const ingresosExternoSlice = createSlice({
    name: 'ingresosExterno',
    initialState,
    reducers: {
        getIngresosExterno: (state, action: PayloadAction<_IngresosExternoRequest>) => {
            void state;
            void action;
            return undefined;
        },
        setIngresosExterno: (state, action: PayloadAction<_IngresosExternoResponse>) => {
            state.response.data.info = {
                ...action.payload.data.info,
                pages: Math.max(action.payload.data.info.pages, 1),
            };
            state.response.data.results = action.payload.data.results ?? [];
        },
        getIngresoExternoById: (state, action: PayloadAction<number>) => {
            void state;
            void action;
            return undefined;
        },
        setIngresoExternoSelected: (state, action: PayloadAction<_IngresoExterno | null>) => {
            state.selectedIngreso = action.payload;
        },
        setCurrentPage: (state, action: PayloadAction<number>) => {
            state.response.data.info.currentPage = action.payload;
        },
        setPageSize: (state, action: PayloadAction<number>) => {
            state.response.data.info.pageSize = action.payload;
        },
    },
});

export const ingresosExternoActions = ingresosExternoSlice.actions;
