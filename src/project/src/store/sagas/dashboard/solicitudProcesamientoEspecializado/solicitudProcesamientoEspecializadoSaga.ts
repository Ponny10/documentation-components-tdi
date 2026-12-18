import type { PayloadAction } from '@reduxjs/toolkit';
import { call, put, takeLatest } from 'redux-saga/effects';

import type {
    _SolicitudProcesamientoCreateRequest,
    _SolicitudProcesamientoDetalleDeleteRequest,
    _SolicitudProcesamientoEspecializado,
    _SolicitudProcesamientoFragmentacionDisponible,
    _SolicitudProcesamientoIniciarProcesoRequest,
    _SolicitudProcesamientoProcesarRequest,
    _SolicitudProcesamientoRechazarRequest,
    _SolicitudProcesamientoValidarRequest,
} from 'models/dashboard/solicitudProcesamientoEspecializado';
import { actions } from 'store/slices';
import { solicitudProcesamientoEspecializadoRequest } from './solicitudProcesamientoEspecializadoRequest';

const errorMessage = (response: _ResponseApi<unknown>, fallback: string) =>
    response.success ? fallback : (response.errors?.[0]?.message ?? fallback);

function* showToast(message: string, type: 'error' | 'success' | 'warning') {
    yield put(actions.general.setToast({ id: Date.now(), message, type }));
}

function* getCatalogos() {
    try {
        const [
            procedimientos,
            indicacionesIrradiacion,
            fragmentaciones,
            paquetesDisponibles,
            plasmasDisponibles,
        ]: [
            _ResponseApi<_ItemCatalog[]>,
            _ResponseApi<_ItemCatalog[]>,
            _ResponseApi<_SolicitudProcesamientoFragmentacionDisponible[]>,
            _ResponseApi<_SolicitudProcesamientoFragmentacionDisponible[]>,
            _ResponseApi<_SolicitudProcesamientoFragmentacionDisponible[]>,
        ] = yield call(solicitudProcesamientoEspecializadoRequest.getCatalogos);

        yield put(
            actions.dashboard.solicitudProcesamientoEspecializado.setCatalogos({
                procedimientos: procedimientos.success ? procedimientos.data : [],
                indicacionesIrradiacion: indicacionesIrradiacion.success
                    ? indicacionesIrradiacion.data
                    : [],
                fragmentaciones: fragmentaciones.success ? fragmentaciones.data : [],
                paquetesDisponibles: paquetesDisponibles.success ? paquetesDisponibles.data : [],
                plasmasDisponibles: plasmasDisponibles.success ? plasmasDisponibles.data : [],
            }),
        );
    } catch {
        yield put(actions.dashboard.solicitudProcesamientoEspecializado.setCatalogosFailed());
        yield* showToast(
            'No fue posible cargar catalogos de procesamiento especializado.',
            'error',
        );
    }
}

function* getBySolicitud({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_SolicitudProcesamientoEspecializado[]> = yield call(
            solicitudProcesamientoEspecializadoRequest.getBySolicitud,
            payload,
        );
        if (!response.success) {
            yield put(actions.dashboard.solicitudProcesamientoEspecializado.setBySolicitudFailed());
            yield* showToast(
                errorMessage(response, 'No fue posible consultar procesamiento especializado.'),
                'error',
            );
            return;
        }
        yield put(
            actions.dashboard.solicitudProcesamientoEspecializado.setBySolicitud(response.data),
        );
    } catch {
        yield put(actions.dashboard.solicitudProcesamientoEspecializado.setBySolicitudFailed());
        yield* showToast('No fue posible consultar procesamiento especializado.', 'error');
    }
}

function* create({ payload }: PayloadAction<_SolicitudProcesamientoCreateRequest>) {
    try {
        const headerId = payload.solicitudProcesamientoEspecializadoId;
        let response: _ResponseApi<_SolicitudProcesamientoEspecializado>;

        if (!headerId) {
            response = yield call(solicitudProcesamientoEspecializadoRequest.create, payload);
        } else if (payload.lavado) {
            response = yield call(
                solicitudProcesamientoEspecializadoRequest.addLavado,
                headerId,
                payload.lavado,
            );
        } else if (payload.reconstituido) {
            response = yield call(
                solicitudProcesamientoEspecializadoRequest.addReconstituido,
                headerId,
                payload.reconstituido,
            );
        } else if (payload.irradiacion) {
            response = yield call(
                solicitudProcesamientoEspecializadoRequest.addIrradiacion,
                headerId,
                payload.irradiacion,
            );
        } else {
            yield put(actions.dashboard.solicitudProcesamientoEspecializado.setMutationFailed());
            yield* showToast('Seleccione un detalle de procesamiento especializado.', 'warning');
            return;
        }

        if (!response.success) {
            yield put(actions.dashboard.solicitudProcesamientoEspecializado.setMutationFailed());
            yield* showToast(
                errorMessage(response, 'No fue posible guardar procesamiento especializado.'),
                'error',
            );
            return;
        }
        yield put(actions.dashboard.solicitudProcesamientoEspecializado.setCreated());
        yield* showToast('Procesamiento especializado agregado correctamente.', 'success');
        yield put(
            actions.dashboard.solicitudProcesamientoEspecializado.getBySolicitud(
                payload.solicitudFk,
            ),
        );
        yield put(actions.dashboard.solicitudProcesamientoEspecializado.getCatalogos());
    } catch {
        yield put(actions.dashboard.solicitudProcesamientoEspecializado.setMutationFailed());
        yield* showToast('No fue posible guardar procesamiento especializado.', 'error');
    }
}

function* deleteDetalle({ payload }: PayloadAction<_SolicitudProcesamientoDetalleDeleteRequest>) {
    try {
        const response: _ResponseApi<null> = yield call(
            solicitudProcesamientoEspecializadoRequest.deleteDetalle,
            payload,
        );
        if (!response.success) {
            yield put(actions.dashboard.solicitudProcesamientoEspecializado.setMutationFailed());
            yield* showToast(errorMessage(response, 'No fue posible eliminar detalle.'), 'error');
            return;
        }
        yield put(actions.dashboard.solicitudProcesamientoEspecializado.setDeleted());
        yield* showToast('Detalle eliminado correctamente.', 'success');
        yield put(
            actions.dashboard.solicitudProcesamientoEspecializado.getBySolicitud(
                payload.solicitudId,
            ),
        );
        yield put(actions.dashboard.solicitudProcesamientoEspecializado.getCatalogos());
    } catch {
        yield put(actions.dashboard.solicitudProcesamientoEspecializado.setMutationFailed());
        yield* showToast('No fue posible eliminar detalle.', 'error');
    }
}

function* finishFlowMutation(response: _ResponseApi<_SolicitudProcesamientoEspecializado>, solicitudId: number, successMessage: string, fallback: string) {
    if (!response.success) {
        yield put(actions.dashboard.solicitudProcesamientoEspecializado.setMutationFailed());
        yield* showToast(errorMessage(response, fallback), 'error');
        return;
    }
    yield put(actions.dashboard.solicitudProcesamientoEspecializado.setCreated());
    yield* showToast(successMessage, 'success');
    yield put(actions.dashboard.solicitudProcesamientoEspecializado.getBySolicitud(solicitudId));
    yield put(actions.dashboard.solicitudProcesamientoEspecializado.getCatalogos());
}

function* validar({ payload }: PayloadAction<_SolicitudProcesamientoValidarRequest>) {
    try {
        const response: _ResponseApi<_SolicitudProcesamientoEspecializado> = yield call(
            solicitudProcesamientoEspecializadoRequest.validar,
            payload,
        );
        yield* finishFlowMutation(
            response,
            payload.solicitudId,
            'Procesamiento especializado validado correctamente.',
            'No fue posible validar procesamiento especializado.',
        );
    } catch {
        yield put(actions.dashboard.solicitudProcesamientoEspecializado.setMutationFailed());
        yield* showToast('No fue posible validar procesamiento especializado.', 'error');
    }
}

function* rechazar({ payload }: PayloadAction<_SolicitudProcesamientoRechazarRequest>) {
    try {
        const response: _ResponseApi<_SolicitudProcesamientoEspecializado> = yield call(
            solicitudProcesamientoEspecializadoRequest.rechazar,
            payload,
        );
        yield* finishFlowMutation(
            response,
            payload.solicitudId,
            'Procesamiento especializado rechazado correctamente.',
            'No fue posible rechazar procesamiento especializado.',
        );
    } catch {
        yield put(actions.dashboard.solicitudProcesamientoEspecializado.setMutationFailed());
        yield* showToast('No fue posible rechazar procesamiento especializado.', 'error');
    }
}

function* iniciarProceso({ payload }: PayloadAction<_SolicitudProcesamientoIniciarProcesoRequest>) {
    try {
        const response: _ResponseApi<_SolicitudProcesamientoEspecializado> = yield call(
            solicitudProcesamientoEspecializadoRequest.iniciarProceso,
            payload,
        );
        yield* finishFlowMutation(
            response,
            payload.solicitudId,
            'Proceso especializado iniciado correctamente.',
            'No fue posible iniciar proceso especializado.',
        );
    } catch {
        yield put(actions.dashboard.solicitudProcesamientoEspecializado.setMutationFailed());
        yield* showToast('No fue posible iniciar proceso especializado.', 'error');
    }
}

function* procesar({ payload }: PayloadAction<_SolicitudProcesamientoProcesarRequest>) {
    try {
        const response: _ResponseApi<_SolicitudProcesamientoEspecializado> = yield call(
            solicitudProcesamientoEspecializadoRequest.procesar,
            payload,
        );
        yield* finishFlowMutation(
            response,
            payload.solicitudId,
            'Procesamiento especializado procesado correctamente.',
            'No fue posible procesar procesamiento especializado.',
        );
    } catch {
        yield put(actions.dashboard.solicitudProcesamientoEspecializado.setMutationFailed());
        yield* showToast('No fue posible procesar procesamiento especializado.', 'error');
    }
}

export function* watchSolicitudProcesamientoEspecializadoSagas() {
    yield takeLatest(
        actions.dashboard.solicitudProcesamientoEspecializado.getCatalogos.type,
        getCatalogos,
    );
    yield takeLatest(
        actions.dashboard.solicitudProcesamientoEspecializado.getBySolicitud.type,
        getBySolicitud,
    );
    yield takeLatest(actions.dashboard.solicitudProcesamientoEspecializado.create.type, create);
    yield takeLatest(
        actions.dashboard.solicitudProcesamientoEspecializado.deleteDetalle.type,
        deleteDetalle,
    );
    yield takeLatest(actions.dashboard.solicitudProcesamientoEspecializado.validar.type, validar);
    yield takeLatest(actions.dashboard.solicitudProcesamientoEspecializado.rechazar.type, rechazar);
    yield takeLatest(
        actions.dashboard.solicitudProcesamientoEspecializado.iniciarProceso.type,
        iniciarProceso,
    );
    yield takeLatest(actions.dashboard.solicitudProcesamientoEspecializado.procesar.type, procesar);
}
