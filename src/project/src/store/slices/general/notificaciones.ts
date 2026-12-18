import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { _NotificacionLog, NotificacionesState } from 'models/general/notificacion';

const initialState: NotificacionesState = {
    notificaciones: [],
    noLeidas: 0,
};

export const notificacionesSlice = createSlice({
    name: 'notificaciones',
    initialState,
    reducers: {
        getNotificaciones: () => {},
        setNotificaciones: (state, action: PayloadAction<_NotificacionLog[]>) => {
            state.notificaciones = [...action.payload];
            state.noLeidas = action.payload.filter((notification) => !notification.leida).length;
        },
        agregarNotificacion: (state, action: PayloadAction<_NotificacionLog>) => {
            state.notificaciones.unshift(action.payload);
            state.noLeidas += 1;
        },
        marcarComoLeida: (_state, _action: PayloadAction<number>) => {},
        setNotificacionComoLeida: (state, action: PayloadAction<number>) => {
            const noti = state.notificaciones.find((n) => n.notificacionLogId === action.payload);
            if (noti && !noti.leida) {
                noti.leida = true;
                state.noLeidas -= 1;
            }
        },
        solicitarLeerTodas: () => {},
        setTodasComoLeidas: (state) => {
            state.notificaciones.forEach((n) => (n.leida = true));
            state.noLeidas = 0;
        },
        conectar: () => {},
    },
});

export const notificacionesActions = notificacionesSlice.actions;
