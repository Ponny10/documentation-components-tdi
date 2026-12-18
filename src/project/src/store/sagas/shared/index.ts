import { all, fork } from 'redux-saga/effects';
import { watchNotificacionSagas } from './notificaciones/notificacionesSagas';
import { watchUbicacionSagas } from './ubicaciones/ubicacionSagas';
import { watchNotificacionesActionSagas } from './notificaciones/notificacionesActionsSagas';
import { watchConfiguracionTokenSaga } from '../dashboard/configuracionToken/configuracionTokenSaga';
import { watchFirmasSagas } from './firmas/firmasSagas';
import { watchSearchPacienteSaga } from './searchPaciente/searchPacienteSaga';

export function* watchSharedSagas() {
    yield all([
        fork(watchUbicacionSagas),
        fork(watchNotificacionSagas),
        fork(watchNotificacionesActionSagas),
        fork(watchConfiguracionTokenSaga),
        fork(watchFirmasSagas),
        fork(watchSearchPacienteSaga),
    ]);
}
