import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type { _OrderColumnsResponse } from 'models/administracion/catalogos/baseCatalog';
import type { _PerfilUsuarioState, _PerfilUsuario } from 'models/general/perfilUsuario';
import type { _SchemaPerfilUsuario } from 'pages/dashboard/perfilUsuario/schemaPerfilUsuario';

const initialState: _PerfilUsuarioState = {
    cerrarModal: false,
    loading: true,
    orderColumns: [],
    response: null,
};

export const perfilUsuarioSlice = createSlice({
    initialState,
    name: 'perfilUsuario',
    reducers: {
        getUsuarioByToken: (_state) => undefined,
        setUsuarioByToken: (state, action: PayloadAction<_PerfilUsuario>) => {
            state.loading = false;
            state.response = action.payload;
        },
        verificarContrasenia: (state, action: PayloadAction<_SchemaPerfilUsuario>) => {
            void action;
            state.cerrarModal = false;
        },
        changePassword: (_state, _action: PayloadAction<_SchemaPerfilUsuario>) => undefined,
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
        cerrarModal: (state, action: PayloadAction<boolean>) => {
            state.cerrarModal = action.payload;
        },
    },
});

export const perfilUsuarioActions = perfilUsuarioSlice.actions;
export default perfilUsuarioSlice.reducer;
