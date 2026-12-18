import { all, fork } from 'redux-saga/effects';

import { watchConsultaExternaBolsaSaga } from 'store/sagas/consultaExterna/consultaExternaBolsa/consultaExternaBolsaSaga';
import { watchConsultaExternaPacienteSaga } from 'store/sagas/consultaExterna/consultaExternaPaciente/consultaExternaPacienteSaga';
import { watchConsultaExternaDonadorSaga } from 'store/sagas/consultaExterna/consultaExternaDonador/consultaExternaDonadorSaga';
import { watchConsultaExternaIngresoSaga } from 'store/sagas/consultaExterna/consultaExternaIngreso/consultaExternaIngresoSaga';

export function* watchConsultaExternaSagas() {
    yield all([
        fork(watchConsultaExternaBolsaSaga),
        fork(watchConsultaExternaDonadorSaga),
        fork(watchConsultaExternaIngresoSaga),
        fork(watchConsultaExternaPacienteSaga),
    ]);
}
