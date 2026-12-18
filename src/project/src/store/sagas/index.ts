import type { Saga } from 'redux-saga';
import type { StoreModule } from 'store/index';

export const loadModuleSagas = async (module: StoreModule): Promise<Saga[]> => {
    switch (module) {
        case 'administracion':
            return [(await import('store/sagas/administracion')).watchAdministracionSagas];
        case 'bancoDeSangre':
            return [(await import('store/sagas/bancoDeSangre')).watchBancoDeSangreSagas];
        case 'consultaExterna':
            return [(await import('store/sagas/consultaExterna')).watchConsultaExternaSagas];
        case 'citaAgenda':
            return [(await import('store/sagas/citaAgenda')).watchCitaAgendaSagas];
        case 'dashboard':
            return [(await import('store/sagas/dashboard')).watchDashboardSagas];
        case 'firmas':
            return [(await import('store/sagas/shared/firmas/firmasSagas')).watchFirmasSagas];
        case 'searchPaciente':
            return [(await import('store/sagas/shared/searchPaciente/searchPacienteSaga')).watchSearchPacienteSaga];
        case 'ubicacion':
            return [(await import('store/sagas/shared/ubicaciones/ubicacionSagas')).watchUbicacionSagas];
        case 'notificacion': {
            const [connection, actions] = await Promise.all([
                import('store/sagas/shared/notificaciones/notificacionesSagas'),
                import('store/sagas/shared/notificaciones/notificacionesActionsSagas'),
            ]);
            return [connection.watchNotificacionSagas, actions.watchNotificacionesActionSagas];
        }
        case 'configuracionToken':
            return [(await import('store/sagas/dashboard/configuracionToken/configuracionTokenSaga')).watchConfiguracionTokenSaga];
        case 'historiaClinica':
            return [(await import('store/sagas/historiaClinica/historiaClinica')).watchHistoriaClinicaSagas];
        case 'laboratorio':
            return [(await import('store/sagas/laboratorio')).watchLaboratorio];
        case 'seguridad':
            return [(await import('store/sagas/seguridad')).watchSeguridadSagas];
        case 'tabs':
            return [];
    }
};
