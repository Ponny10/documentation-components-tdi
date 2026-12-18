import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import type { _Notificacion, _NotificacionesState } from 'models/dashboard/notificaciones';
import type {
    _NotificacionPlantilla,
    _NotificacionPlantillaResponse,
} from 'models/general/notificacion';
import type { _SchemaNotificacionPlantilla } from 'pages/dashboard/notificaciones/schemaNotificacion';

const initialState: _NotificacionesState = {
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
        metadata: { vista: { id: 0, nombre: '' } },
    },
};

export const notificacionesSlice = createSlice({
    initialState,
    name: 'dashboardNotificaciones',
    reducers: {
        getSearchNotificaciones: (_state, _action: PayloadAction<_RequestParamsSearch>) =>
            undefined,
        setSearchNotificaciones: (
            state,
            action: PayloadAction<_ResponseApiData<_NotificacionPlantillaResponse>>,
        ) => {
            state.response = action.payload;
        },
        getOrderColumns: (_state, _action: PayloadAction<number>) => undefined,
        setOrderColumns: (state, action: PayloadAction<_OrderColumnsResponse[]>) => {
            state.orderColumns = action.payload;
        },
        updateOrderColumnsVisibility: (
            state,
            action: PayloadAction<{ id: number; visible: boolean }>,
        ) => {
            const { id, visible } = action.payload;
            state.orderColumns = state.orderColumns.map((column) =>
                column.vistaColumnaId === id ? { ...column, visible } : column,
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
        addNotificacion: (_state, _action: PayloadAction<_SchemaNotificacionPlantilla>) =>
            undefined,
        updateNotificacion: (
            _state,
            _action: PayloadAction<_UpdateRequestCatalog<_SchemaNotificacionPlantilla>>,
        ) => undefined,
        deleteNotificacion: (_state, _action: PayloadAction<number>) => undefined,
    },
});

export const notificacionesActions = notificacionesSlice.actions;
