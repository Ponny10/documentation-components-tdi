import { all, fork } from 'redux-saga/effects';

import { watchCatalogosSagas } from 'store/sagas/administracion/catalogos';

export function* watchAdministracionSagas() {
    yield all([fork(watchCatalogosSagas)]);
}
