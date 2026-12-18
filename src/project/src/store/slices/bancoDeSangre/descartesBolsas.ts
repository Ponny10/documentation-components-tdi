import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type {
    _GuardarDescarteBolsasRequest,
    _DescarteBolsaSearchResponse,
    _DescarteBolsaState,
    _DescarteBolsa,
} from 'models/bancoDeSangre/descartesBolsas';

const initialState: _DescarteBolsaState = {
    selected: null,
    saveSuccess: false,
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
        metadata: null,
    },
};

export const descartesBolsasSlice = createSlice({
    initialState,
    name: 'descartesBolsas',
    reducers: {
        getSearchDesacarteBolsas: (_state, _action: PayloadAction<_RequestParamsSearch>) =>
            undefined,
        setSearchDesacarteBolsas: (state, action: PayloadAction<_DescarteBolsaSearchResponse>) => {
            state.response = action.payload;
        },
        getDesarteBolsaId: (state, _action: PayloadAction<number>) => {
            state.selected = null;
        },
        setDesarteBolsaId: (state, action: PayloadAction<_DescarteBolsa>) => {
            state.selected = action.payload;
        },
        clearDesarteBolsaId: (state) => {
            state.selected = null;
        },
        setCurrentPage: (state, action: PayloadAction<number>) => {
            state.response.data.info.currentPage = action.payload;
        },
        setPageSize: (state, action: PayloadAction<number>) => {
            state.response.data.info.pageSize = action.payload;
            state.response.data.info.currentPage = 1;
        },
        printComprobante: (_state, _action: PayloadAction<number>) => undefined,
        viewComprobante: (_state, _action: PayloadAction<number>) => undefined,
        guardDescarteBolsas: (state, _action: PayloadAction<_GuardarDescarteBolsasRequest>) => {
            state.saveSuccess = false;
        },
        setGuardDescarteBolsasSuccess: (state) => {
            state.saveSuccess = true;
        },
        clearGuardDescarteBolsasSuccess: (state) => {
            state.saveSuccess = false;
        },
    },
});

export const descartesBolsasActions = descartesBolsasSlice.actions;
