import { combineReducers } from '@reduxjs/toolkit';

import { calendarioActions, calendarioSlice } from 'store/slices/laboratorio/calendario';
import {
    ordenesMultiplesActions,
    ordenesMultiplesSlice,
} from 'store/slices/laboratorio/ordenesMultiples';
import { ordenActions, ordenSlice } from './ordenes';

export const laboratorioActions = {
    calendario: calendarioActions,
    orden: ordenActions,
    ordenesMultiples: ordenesMultiplesActions,
};

export const laboratorioReducers = combineReducers({
    calendario: calendarioSlice.reducer,
    orden: ordenSlice.reducer,
    ordenesMultiples: ordenesMultiplesSlice.reducer,
});
