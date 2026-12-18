import { all, fork } from 'redux-saga/effects';

import { watchDonadorBlobIngresoSagas } from './ingreso/donadorBlobIngresoSaga';
import { watchDonadorFotoIngresoSagas } from './ingreso/donadorFotoIngresoSaga';
import { watchIngresoSagas } from 'store/sagas/dashboard/ingreso/ingresoSagas';
import { watchIngresosExternoSagas } from 'store/sagas/dashboard/ingresosExterno/ingresosExternoSaga';
import { watchNotificacionesSagas } from './notificaciones/notificacionesSaga';
import { watchPerfilSagas } from 'store/sagas/dashboard/perfil/perfilSaga';
import { watchPerfilUsuarioSagas } from 'store/sagas/dashboard/perfilUsuario/perfilUsuarioSaga';
import { watchReportsSagas } from './reportes/reportesSaga';
import { watchSolicitudSagas } from './solicitud/solicitudSaga';
import { watchSolicitudProcesamientoEspecializadoSagas } from './solicitudProcesamientoEspecializado/solicitudProcesamientoEspecializadoSaga';
import { watchUsuarioConfiguracionSagas } from 'store/sagas/dashboard/usuarioConfiguracion/usuarioConfiguracionSaga';

export function* watchDashboardSagas() {
    yield all([fork(watchDonadorBlobIngresoSagas)]);
    yield all([fork(watchDonadorFotoIngresoSagas)]);
    yield all([fork(watchIngresoSagas)]);
    yield all([fork(watchIngresosExternoSagas)]);
    yield all([fork(watchNotificacionesSagas)]);
    yield all([fork(watchPerfilSagas)]);
    yield all([fork(watchPerfilUsuarioSagas)]);
    yield all([fork(watchReportsSagas)]);
    yield all([fork(watchSolicitudSagas)]);
    yield all([fork(watchSolicitudProcesamientoEspecializadoSagas)]);
    yield all([fork(watchUsuarioConfiguracionSagas)]);
}
