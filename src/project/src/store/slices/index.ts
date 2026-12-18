import { authActions, authReducers } from 'store/slices/auth';
import { citaAgendaActions, citaAgendaSlice } from 'store/slices/citaAgenda';
import { generalActions, generalSlice } from 'store/slices/general';

type _Actions = {
    administracion: typeof import('store/slices/administracion').administracionActions;
    auth: typeof authActions;
    bancoDeSangre: typeof import('store/slices/bancoDeSangre').bancoDeSangreActions;
    consultaExterna: typeof import('store/slices/consultaExterna').consultaExternaActions;
    citaAgenda: typeof citaAgendaActions;
    dashboard: typeof import('store/slices/dashboard').dashboardActions;
    firmas: typeof import('store/slices/general/firmas').firmasActions;
    searchPaciente: typeof import('store/slices/general/searchPacienteSlice').searchPacienteActions;
    general: typeof generalActions;
    ubicacion: typeof import('store/slices/general/ubicaciones').ubicacionActions;
    notificacion: typeof import('store/slices/general/notificaciones').notificacionesActions;
    configuracionToken: typeof import('store/slices/general/configuracionToken').configuracionTokenActions;
    historiaClinica: typeof import('store/slices/historiaClinica').historiaClinicaActions;
    laboratorio: typeof import('store/slices/laboratorio').laboratorioActions;
    seguridad: typeof import('store/slices/seguridad').seguridadActions;
};

export type RootState = {
    administracion: ReturnType<typeof import('store/slices/administracion').administracionReducers>;
    auth: ReturnType<typeof authReducers>;
    bancoDeSangre: ReturnType<typeof import('store/slices/bancoDeSangre').bancoDeSangreReducers>;
    consultaExterna: ReturnType<typeof import('store/slices/consultaExterna').consultaExternaReducers>;
    citaAgenda: ReturnType<typeof citaAgendaSlice.reducer>;
    dashboard: ReturnType<typeof import('store/slices/dashboard').dashboardReducers>;
    firmas: ReturnType<typeof import('store/slices/general/firmas').firmasSlice.reducer>;
    searchPaciente: ReturnType<typeof import('store/slices/general/searchPacienteSlice').searchPacienteSlice.reducer>;
    general: ReturnType<typeof generalSlice.reducer>;
    ubicacion: ReturnType<typeof import('store/slices/general/ubicaciones').ubicacionSlice.reducer>;
    notificacion: ReturnType<typeof import('store/slices/general/notificaciones').notificacionesSlice.reducer>;
    configuracionToken: ReturnType<typeof import('store/slices/general/configuracionToken').configuracionTokenSlice.reducer>;
    historiaClinica: ReturnType<typeof import('store/slices/historiaClinica').historiaClinicaSlice.reducer>;
    laboratorio: ReturnType<typeof import('store/slices/laboratorio').laboratorioReducers>;
    seguridad: ReturnType<typeof import('store/slices/seguridad').seguridadReducers>;
};

export const actions = {
    auth: authActions,
    citaAgenda: citaAgendaActions,
    general: generalActions,
} as _Actions;

export const registerActions = <Key extends keyof _Actions>(key: Key, value: _Actions[Key]) => {
    actions[key] = value;
};
