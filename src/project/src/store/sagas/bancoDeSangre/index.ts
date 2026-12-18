import { all, fork } from 'redux-saga/effects';

import { watchDescartesBolsasSaga } from './descartesBolsas/descartesBolsasSaga';
import { watchDevolucionComponentesSaga } from './devolucionComponentes/devolucionComponentesSaga';
import { watchEgresosExternosPuestoSangradoSaga } from './egresosExternosPuestoSangrado/egresosExternosPuestoSangradoSaga';
import { watchEgresosExternosSaga } from './egresosExternos/egresosExternosSaga';
import { watchFragmentacionPediatricaSaga } from './fragmentacionPediatrica/fragmentacionPediatricaSaga';
import { watchImpresionMultipleSaga } from './impresionMultiple/impresionMultipleSaga';
import { watchIngresosExternosSaga } from './ingresosExternos/ingresosExternosSaga';
import { watchIrradiacionSaga } from './irradiacion/irradiacionSaga';
import { watchReservacionesSaga } from './reservaciones/reservacionesSagas';
import { watchBolsasSaga } from './bolsas/bolsasSaga';
import { watchFragmentacionSaga } from './fragmentaciones/fragmentacionesSaga';
import { watchAlmacenBolsasSaga } from './almacenBolsas/almacenBolsasSaga';
import { watchDescarteBolsasAlmacenSaga } from './descarteBolsas/descarteBolsasAlmacenSaga';
import { watchTrazabilidadBolsasSaga } from './trazabilidadBolsas/trazabilidadBolsasSaga';

export function* watchBancoDeSangreSagas() {
    yield all([
        fork(watchTrazabilidadBolsasSaga),
        fork(watchAlmacenBolsasSaga),
        fork(watchDescarteBolsasAlmacenSaga),
        fork(watchDescartesBolsasSaga),
        fork(watchDevolucionComponentesSaga),
        fork(watchEgresosExternosPuestoSangradoSaga),
        fork(watchEgresosExternosSaga),
        fork(watchFragmentacionSaga),
        fork(watchFragmentacionPediatricaSaga),
        fork(watchImpresionMultipleSaga),
        fork(watchIngresosExternosSaga),
        fork(watchIrradiacionSaga),
        fork(watchReservacionesSaga),
        fork(watchBolsasSaga),
    ]);
}
