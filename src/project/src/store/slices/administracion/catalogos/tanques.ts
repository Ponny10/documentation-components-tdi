import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import type {
    _Tanque,
    _TanqueRequest,
    _TanqueState,
} from 'models/administracion/catalogos/tanques';

const initialState: _TanqueState = {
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
    saveSucceeded: false,
    selectedTanque: null,
    tanqueCombo: null,
    tanquesCajones: [],
    tanquesList: [],
};

export const tanquesSlice = createSlice({
    initialState,
    name: 'tanques',
    reducers: {
        getSearchTanque: (_state, _action: PayloadAction<_RequestParamsSearch>) => undefined,
        setSearchTanque: (state, action: PayloadAction<_ResponseApiData<_Tanque>>) => {
            state.response = action.payload;
        },
        getTanqueById: (_state, _action: PayloadAction<number>) => undefined,
        setTanqueById: (state, action: PayloadAction<_Tanque | null>) => {
            state.selectedTanque = action.payload;
        },
        setTanqueCombo: (state, action: PayloadAction<_CatalogEntry | null>) => {
            state.tanqueCombo = action.payload;
        },
        setTanquesCajones: (state, action: PayloadAction<string[]>) => {
            state.tanquesCajones = action.payload;
        },
        addTanqueCajon: (state, action: PayloadAction<string>) => {
            state.tanquesCajones.push(action.payload);
        },
        removeTanqueCajon: (state, action: PayloadAction<string>) => {
            state.tanquesCajones = state.tanquesCajones.filter((item) => item !== action.payload);
        },
        getTanquesList: () => undefined,
        setTanquesList: (state, action: PayloadAction<_ItemCatalog[]>) => {
            state.tanquesList = action.payload;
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
        addTanque: (state, _action: PayloadAction<_TanqueRequest>) => {
            state.saveSucceeded = false;
        },
        updateTanque: (state, _action: PayloadAction<_UpdateRequestCatalog<_TanqueRequest>>) => {
            state.saveSucceeded = false;
        },
        deleteTanque: (_state, _action: PayloadAction<number>) => undefined,
        setSaveSucceeded: (state, action: PayloadAction<boolean>) => {
            state.saveSucceeded = action.payload;
        },
    },
});

export const tanquesActions = tanquesSlice.actions;
