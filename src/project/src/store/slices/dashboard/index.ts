import { combineReducers } from '@reduxjs/toolkit';

import {
    configuracionImpresionesActions,
    configuracionImpresionesSlice,
} from 'store/slices/dashboard/configuracionImpresiones';
import { ingresoActions, ingresoReducers } from 'store/slices/dashboard/ingreso';
import {
    ingresosExternoActions,
    ingresosExternoSlice,
} from 'store/slices/dashboard/ingresosExterno';
import { tabsActions, tabsSlice } from 'store/slices/dashboard/tabsSlice';
import { perfilActions, perfilSlice } from 'store/slices/dashboard/perfilSlice';
import {
    perfilUsuarioActions,
    perfilUsuarioSlice,
} from 'store/slices/dashboard/perfilUsuarioSlice';
import {
    usuarioConfiguracionActions,
    usuarioConfiguracionSlice,
} from 'store/slices/dashboard/usuarioConfiguracion';
import { reportsActions, reportsSlice } from './reportes';
import { solicitudActions, solicitudSlice } from './solicitud';
import {
    solicitudProcesamientoEspecializadoActions,
    solicitudProcesamientoEspecializadoSlice,
} from './solicitudProcesamientoEspecializado';
import { notificacionesActions, notificacionesSlice } from './notificaciones';

export const dashboardActions = {
    configuracionImpresiones: configuracionImpresionesActions,
    ingreso: ingresoActions,
    ingresosExterno: ingresosExternoActions,
    notificaciones: notificacionesActions,
    perfil: perfilActions,
    perfilUsuario: perfilUsuarioActions,
    reports: reportsActions,
    solicitud: solicitudActions,
    solicitudProcesamientoEspecializado: solicitudProcesamientoEspecializadoActions,
    tabs: tabsActions,
    usuarioConfiguracion: usuarioConfiguracionActions,
};

export const dashboardReducers = combineReducers({
    configuracionImpresiones: configuracionImpresionesSlice.reducer,
    ingreso: ingresoReducers,
    ingresosExterno: ingresosExternoSlice.reducer,
    notificaciones: notificacionesSlice.reducer,
    perfil: perfilSlice.reducer,
    perfilUsuario: perfilUsuarioSlice.reducer,
    reports: reportsSlice.reducer,
    solicitud: solicitudSlice.reducer,
    solicitudProcesamientoEspecializado: solicitudProcesamientoEspecializadoSlice.reducer,
    tabs: tabsSlice.reducer,
    usuarioConfiguracion: usuarioConfiguracionSlice.reducer,
});
