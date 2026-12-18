import { all, fork } from 'redux-saga/effects';

import { watchBitacoraSagas } from 'store/sagas/seguridad/bitacora/bitacoraSaga';
import { watchPermisosSagas } from 'store/sagas/seguridad/permisos/permisosSaga';
import { watchCuentaAccesoSaga } from './cuentaAcceso/cuentaAccesoSaga';
import { watchPerfilesSaga } from 'store/sagas/seguridad/perfiles/perfilesSaga';

export function* watchSeguridadSagas() {
    yield all([fork(watchCuentaAccesoSaga)]);
    yield all([fork(watchBitacoraSagas)]);
    yield all([fork(watchPermisosSagas)]);
    yield all([fork(watchPerfilesSaga)]);
}
