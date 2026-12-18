import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import { toggleNode, updateChanges } from 'pages/seguridad/permisos/helpers';
import type {
    _MenuItem,
    _MenuResponse,
    _Perfiles,
    _PermisosState,
    _SavePermisos,
} from 'models/seguridad/permisos';

const initialState: _PermisosState = {
    menu: {
        data: {
            permissions: [],
            isSuperAdmin: false,
        },
    },
    menuCambios: [],
    menuReferencia: [],
    perfiles: null,
};

export const permisosSlice = createSlice({
    initialState,
    name: 'permisos',
    reducers: {
        getPerfiles: () => undefined,
        setPerfiles: (state: _PermisosState, action: PayloadAction<_Perfiles[]>) => {
            state.perfiles = action.payload;
        },
        getPermisos: (_state: _PermisosState, _payload: PayloadAction<number>) => undefined,
        setPermisos: (state: _PermisosState, action: PayloadAction<_MenuResponse>) => {
            state.menu.data = action.payload.data;
            state.menuReferencia = action.payload.data.permissions;
            state.menuCambios = [];
        },
        savePermisos: (_state: _PermisosState, _payload: PayloadAction<_SavePermisos>) => undefined,
        togglePermiso: (
            state,
            action: PayloadAction<{ menuId: number; field: 'isView' | 'isActive' }>,
        ) => {
            const modifiedNode = toggleNode(
                state.menu.data.permissions,
                action.payload.menuId,
                action.payload.field,
            );
            if (modifiedNode) {
                updateChanges(state, modifiedNode);
            }
        },
        resetMenuCambios: (state: _PermisosState) => ({
            ...state,
            menuCambios: [],
        }),
    },
});

export const permisosActions = permisosSlice.actions;
