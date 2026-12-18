import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import type { _PerfilUsuario } from 'models/general/perfilUsuario';
import type { _SchemaUsuarioConfiguracion } from 'pages/dashboard/usuarioConfiguracion/schemaUsuarioConfiguracion';
import type { _UsuarioConfiguracionState } from 'models/general/usuarioConfiguracion';

const initialState: _UsuarioConfiguracionState = {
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

export const usuarioConfiguracionSlice = createSlice({
    initialState,
    name: 'usuarioConfiguracion',
    reducers: {
        getSearchUsuarioConfiguracion: (_state, _payload: PayloadAction<_RequestParamsSearch>) =>
            undefined,
        setSearchUsuarioConfiguracion: (
            state,
            action: PayloadAction<_ResponseApiData<_PerfilUsuario>>,
        ) => {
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
        addUsuarioConfiguracion: (_state, _action: PayloadAction<_SchemaUsuarioConfiguracion>) =>
            undefined,
        updateUsuarioConfiguracion: (
            _state,
            _action: PayloadAction<_UpdateRequestCatalog<_SchemaUsuarioConfiguracion>>,
        ) => undefined,
        deleteUsuarioConfiguracion: (_state, _action: PayloadAction<number>) => undefined,
    },
});

export const usuarioConfiguracionActions = usuarioConfiguracionSlice.actions;
