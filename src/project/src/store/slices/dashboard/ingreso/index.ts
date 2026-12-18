import { combineReducers } from '@reduxjs/toolkit';

import { ingresosActions, ingresosSlice } from 'store/slices/dashboard/ingreso/ingresoSlice';
import {
    formIngresoActions,
    formIngresoSlice,
} from 'store/slices/dashboard/ingreso/formIngresoSlice';
import { donadorFotoIngresoActions, donadorFotoIngresoSlice } from './donadorFotoIngresoSlice';
import { donadorBlobIngresoActions, donadorBlobIngresoSlice } from './donadorBlobIngresoSlice';

export const ingresoActions = {
    ingreso: ingresosActions,
    formIngreso: formIngresoActions,
    donadorFotoIngreso: donadorFotoIngresoActions,
    donadorBlobIngreso: donadorBlobIngresoActions,
};

export const ingresoReducers = combineReducers({
    ingreso: ingresosSlice.reducer,
    formIngreso: formIngresoSlice.reducer,
    donadorFotoIngreso: donadorFotoIngresoSlice.reducer,
    donadorBlobIngreso: donadorBlobIngresoSlice.reducer,
});
