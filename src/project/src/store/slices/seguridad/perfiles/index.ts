import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import type { _Perfil, _PerfilState } from 'models/seguridad/perfiles';
import type { _SchemaPerfil } from 'pages/seguridad/perfiles/schemaPerfil';

const initialState: _PerfilState = {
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

export const perfilesSlice = createSlice({
    initialState,
    name: 'perfiles',
    reducers: {
        getSearchPerfil: (state, action: PayloadAction<_RequestParamsSearch>) => {
            state;
            action.payload;
        },
        setSearchPerfil: (state, action: PayloadAction<_ResponseApiData<_Perfil>>) => {
            state.response.data.info = action.payload.data.info;
            state.response.data.results = action.payload.data.results;
            state.response.metadata = action.payload.metadata;
        },
        getOrderColumns: (state, action: PayloadAction<number>) => {
            state;
            action.payload;
        },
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
        setUpdatetOrderColumns: (state, action: PayloadAction<_OrderColumnsRequest[]>) => {
            state;
            action.payload;
        },
        setCurrentPage: (state, action: PayloadAction<number>) => {
            state.response.data.info.currentPage = action.payload;
        },
        setPageSize: (state, action: PayloadAction<number>) => {
            state.response.data.info.pageSize = action.payload;
        },
        addPerfil: (state, action: PayloadAction<_SchemaPerfil>) => {
            state;
            action.payload;
        },
        updatePerfil: (state, action: PayloadAction<_UpdateRequestCatalog<_SchemaPerfil>>) => {
            state;
            action.payload;
        },
        deletePerfil: (state, action: PayloadAction<number>) => {
            state;
            action.payload;
        },
    },
});

export const perfilesActions = perfilesSlice.actions;
