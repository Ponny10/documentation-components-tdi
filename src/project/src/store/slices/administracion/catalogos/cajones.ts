import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import type { _Cajon, _CajonState } from 'models/administracion/catalogos/cajones';
import type { _SchemaCajon } from 'pages/administracion/catalogos/cajones/schemaCajon';

const initialState: _CajonState = {
    cajonCombo: null,
    cajonesList: [],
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

export const cajonesSlice = createSlice({
    initialState,
    name: 'cajones',
    reducers: {
        getSearchCajon: (_state, _action: PayloadAction<_RequestParamsSearch>) => undefined,
        setSearchCajon: (state, action: PayloadAction<_ResponseApiData<_Cajon>>) => {
            state.response = action.payload;
        },
        setCajonCombo: (state, action: PayloadAction<_CatalogEntry | null>) => {
            state.cajonCombo = action.payload;
        },
        getCajonesList: () => undefined,
        setCajonesList: (state, action: PayloadAction<_ItemCatalog[]>) => {
            state.cajonesList = action.payload;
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
        addCajon: (_state, _action: PayloadAction<_SchemaCajon>) => undefined,
        updateCajon: (_state, _action: PayloadAction<_UpdateRequestCatalog<_SchemaCajon>>) =>
            undefined,
        deleteCajon: (_state, _action: PayloadAction<number>) => undefined,
    },
});

export const cajonesActions = cajonesSlice.actions;
