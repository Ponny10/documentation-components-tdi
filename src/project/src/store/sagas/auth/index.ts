import { all, fork } from 'redux-saga/effects';

import { watchLogSagas } from 'store/sagas/auth/logSagas';

export function* watchAuthSagas() {
    yield all([fork(watchLogSagas)]);
}
