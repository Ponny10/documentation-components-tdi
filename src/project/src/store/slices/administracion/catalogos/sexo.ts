import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import type { _SchemaSexo } from 'pages/administracion/catalogos/sexo/schemaSexo';
import type { _Sexo, _SexoState } from 'models/administracion/catalogos/sexo';

const initialState: _SexoState = {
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
    sexoCombo: null,
    sexoList: [],
};

export const sexoSlice = createSlice({
    initialState,
    name: 'sexo',
    reducers: {
        getSearchSexo: (_state, _payload: PayloadAction<_RequestParamsSearch>) => undefined,
        setSearchSexo: (state, action: PayloadAction<_ResponseApiData<_Sexo>>) => {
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
        getSexoList: () => undefined,
        setSexoList: (state, action: PayloadAction<_ItemCatalog[]>) => {
            state.sexoList = action.payload;
        },
        setSexoCombo: (state, action: PayloadAction<_CatalogEntry>) => {
            state.sexoCombo = action.payload;
        },
        setCurrentPage: (state, action: PayloadAction<number>) => {
            state.response.data.info.currentPage = action.payload;
        },
        setPageSize: (state, action: PayloadAction<number>) => {
            state.response.data.info.pageSize = action.payload;
        },
        addSexo: (_state, _action: PayloadAction<_SchemaSexo>) => undefined,
        updateSexo: (_state, _action: PayloadAction<_UpdateRequestCatalog<_SchemaSexo>>) =>
            undefined,
        deleteSexo: (_state, _action: PayloadAction<number>) => undefined,
    },
});

export const sexoActions = sexoSlice.actions;
