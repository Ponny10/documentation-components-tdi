import { combineReducers } from '@reduxjs/toolkit';

import { bitacoraActions, bitacoraSlice } from 'store/slices/seguridad/bitacora';
import { cuentaAccesoActions, cuentaAccesoSlice } from './cuentaAcceso/cuentaAcceso';
import { perfilesActions, perfilesSlice } from 'store/slices/seguridad/perfiles';
import { permisosActions, permisosSlice } from 'store/slices/seguridad/permisos';

export const seguridadActions = {
    bitacora: bitacoraActions,
    cuentaAcceso: cuentaAccesoActions,
    perfiles: perfilesActions,
    permisos: permisosActions,
};

export const seguridadReducers = combineReducers({
    bitacora: bitacoraSlice.reducer,
    cuentaAcceso: cuentaAccesoSlice.reducer,
    perfiles: perfilesSlice.reducer,
    permisos: permisosSlice.reducer,
});
