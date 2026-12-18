import { all, fork } from 'redux-saga/effects';

import { watchCalendarioSagas } from 'store/sagas/laboratorio/calendario/calendarioSaga';
import { watchOrdenesMultiplesSagas } from 'store/sagas/laboratorio/ordenesMultiples/ordenesMultiplesSaga';
import { watchOrdenSagas } from 'store/sagas/laboratorio/orden/ordenSaga';

export function* watchLaboratorio() {
    yield all([fork(watchCalendarioSagas)]);
    yield all([fork(watchOrdenesMultiplesSagas)]);
    yield all([fork(watchOrdenSagas)]);
}
