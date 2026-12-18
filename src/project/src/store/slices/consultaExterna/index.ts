import { combineReducers } from '@reduxjs/toolkit';

import {
    consultaExternaBolsaActions,
    consultaExternaBolsaSlice,
} from 'store/slices/consultaExterna/consultaExternaBolsa';
import {
    consultaExternaPacienteActions,
    consultaExternaPacienteSlice,
} from 'store/slices/consultaExterna/consultaExternaPaciente';
import {
    consultaExternaDonadorActions,
    consultaExternaDonadorSlice,
} from 'store/slices/consultaExterna/consultaExternaDonador';
import {
    consultaExternaIngresoActions,
    consultaExternaIngresoSlice,
} from 'store/slices/consultaExterna/consultaExternaIngreso';

export const consultaExternaActions = {
    consultaExternaBolsa: consultaExternaBolsaActions,
    consultaExternaDonador: consultaExternaDonadorActions,
    consultaExternaIngreso: consultaExternaIngresoActions,
    consultaExternaPaciente: consultaExternaPacienteActions,
};

export const consultaExternaReducers = combineReducers({
    consultaExternaBolsa: consultaExternaBolsaSlice.reducer,
    consultaExternaDonador: consultaExternaDonadorSlice.reducer,
    consultaExternaIngreso: consultaExternaIngresoSlice.reducer,
    consultaExternaPaciente: consultaExternaPacienteSlice.reducer,
});
