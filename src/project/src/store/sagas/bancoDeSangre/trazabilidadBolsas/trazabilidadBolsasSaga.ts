import { call, put, select, takeLatest } from 'redux-saga/effects';
import type { RootState } from 'store/index';
import type { PayloadAction } from '@reduxjs/toolkit';

import { actions } from 'store/slices';
import { trazabilidadBolsasMapper } from './trazabilidadBolsasMapper';
import { trazabilidadBolsasRequest } from './trazabilidadBolsasRequest';
import type {
    _SearchTrazabilidadBolsaResponse,
    _TrazabilidadFragmentacion,
    _TrazabilidadRequest,
    _TrazabilidadTab,
    _TrazabilidadBiometria,
    _TrazabilidadComponente,
    _TrazabilidadTransfusion,
    _TrazabilidadSolicitudCompatibilidad,
    _TrazabilidadReservacion,
    _TrazabilidadMovimiento,
} from 'models/bancoDeSangre/trazabilidadBolsas';

const catalog = actions.bancoDeSangre.trazabilidadBolsas;

function* buscarBolsa(action: PayloadAction<unknown>) {
    if (!catalog.buscarBolsa.match(action)) return;
    const { payload } = action;
    try {
        const response: _ResponseApi<_SearchTrazabilidadBolsaResponse> = yield call(
            trazabilidadBolsasRequest.getBuscarBolsa,
            payload,
        );
        if (response.success) {
            yield put(catalog.setBuscarBolsa(trazabilidadBolsasMapper.fromApi(response.data)));
            yield put(
                catalog.buscarTab({
                    ...payload,
                    page: 1,
                    pageSize: 100,
                }),
            );
        } else {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: response.errors[0].message,
                    type: 'error',
                }),
            );
            yield put(catalog.resetState());
        }
    } catch {
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Error inesperado al realizar la busqueda de bolsa',
                type: 'error',
            }),
        );
        yield put(catalog.resetState());
    }
}

function* buscarFragmentaciones(action: PayloadAction<unknown>) {
    if (!catalog.buscarFragmentaciones.match(action)) return;
    try {
        const response: _ResponseApi<_ResponseApiData<_TrazabilidadFragmentacion>> = yield call(
            trazabilidadBolsasRequest.searchFragmentaciones,
            action.payload,
        );
        if (response.success) {
            yield put(
                catalog.setFragmentaciones(
                    trazabilidadBolsasMapper.fragmentacionesFromApi(response.data),
                ),
            );
        } else {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: response.errors[0].message,
                    type: 'error',
                }),
            );
            yield put(catalog.resetState());
        }
    } catch {
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Error inesperado al obtener Fragmentaciones',
                type: 'error',
            }),
        );
        yield put(catalog.resetState());
    }
}

function* buscarComponentes(action: PayloadAction<unknown>) {
    if (!catalog.buscarComponentes.match(action)) return;
    const message = 'No fue posible consultar Componentes.';
    try {
        const response: _ResponseApi<_ResponseApiData<_TrazabilidadComponente>> = yield call(
            trazabilidadBolsasRequest.searchComponentes,
            action.payload,
        );
        if (response.success) {
            yield put(
                catalog.setComponentes(trazabilidadBolsasMapper.componentesFromApi(response.data)),
            );
        } else {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: response.errors?.[0]?.message ?? message,
                    type: 'error',
                }),
            );
            yield put(catalog.buscarComponentesFailed());
        }
    } catch {
        yield put(actions.general.setToast({ id: Date.now(), message, type: 'error' }));
        yield put(catalog.buscarComponentesFailed());
    }
}

function* buscarTransfusiones(action: PayloadAction<unknown>) {
    if (!catalog.buscarTransfusiones.match(action)) return;
    const message = 'No fue posible consultar Transfusiones.';
    try {
        const response: _ResponseApi<_ResponseApiData<_TrazabilidadTransfusion>> = yield call(
            trazabilidadBolsasRequest.searchTransfusiones,
            action.payload,
        );
        if (response.success) {
            yield put(
                catalog.setTransfusiones(
                    trazabilidadBolsasMapper.transfusionesFromApi(response.data),
                ),
            );
        } else {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: response.errors?.[0]?.message ?? message,
                    type: 'error',
                }),
            );
            yield put(catalog.buscarTransfusionesFailed());
        }
    } catch {
        yield put(actions.general.setToast({ id: Date.now(), message, type: 'error' }));
        yield put(catalog.buscarTransfusionesFailed());
    }
}

function* buscarSolicitudesCompatibilidad(action: PayloadAction<unknown>) {
    if (!catalog.buscarSolicitudesCompatibilidad.match(action)) return;
    const message = 'No fue posible consultar Solicitudes compatibilidad.';
    try {
        const response: _ResponseApi<_ResponseApiData<_TrazabilidadSolicitudCompatibilidad>> =
            yield call(trazabilidadBolsasRequest.searchSolicitudesCompatibilidad, action.payload);
        if (response.success) {
            yield put(
                catalog.setSolicitudesCompatibilidad(
                    trazabilidadBolsasMapper.solicitudesCompatibilidadFromApi(response.data),
                ),
            );
        } else {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: response.errors?.[0]?.message ?? message,
                    type: 'error',
                }),
            );
            yield put(catalog.buscarSolicitudesCompatibilidadFailed());
        }
    } catch {
        yield put(actions.general.setToast({ id: Date.now(), message, type: 'error' }));
        yield put(catalog.buscarSolicitudesCompatibilidadFailed());
    }
}

function* buscarReservaciones(action: PayloadAction<unknown>) {
    if (!catalog.buscarReservaciones.match(action)) return;
    const message = 'No fue posible consultar Reservaciones.';
    try {
        const response: _ResponseApi<_ResponseApiData<_TrazabilidadReservacion>> = yield call(
            trazabilidadBolsasRequest.searchReservaciones,
            action.payload,
        );
        if (response.success) {
            yield put(
                catalog.setReservaciones(
                    trazabilidadBolsasMapper.reservacionesFromApi(response.data),
                ),
            );
        } else {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: response.errors?.[0]?.message ?? message,
                    type: 'error',
                }),
            );
            yield put(catalog.buscarReservacionesFailed());
        }
    } catch {
        yield put(actions.general.setToast({ id: Date.now(), message, type: 'error' }));
        yield put(catalog.buscarReservacionesFailed());
    }
}

function* buscarMovimientos(action: PayloadAction<unknown>) {
    if (!catalog.buscarMovimientos.match(action)) return;
    const message = 'No fue posible consultar Movimientos.';
    try {
        const response: _ResponseApi<_ResponseApiData<_TrazabilidadMovimiento>> = yield call(
            trazabilidadBolsasRequest.searchMovimientos,
            action.payload,
        );
        if (response.success) {
            yield put(
                catalog.setMovimientos(trazabilidadBolsasMapper.movimientosFromApi(response.data)),
            );
        } else {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: response.errors?.[0]?.message ?? message,
                    type: 'error',
                }),
            );
            yield put(catalog.buscarMovimientosFailed());
        }
    } catch {
        yield put(actions.general.setToast({ id: Date.now(), message, type: 'error' }));
        yield put(catalog.buscarMovimientosFailed());
    }
}

function* buscarLaboratorio(action: PayloadAction<unknown>) {
    if (
        !catalog.buscarBiometria.match(action) &&
        !catalog.buscarBiologiaMolecular.match(action) &&
        !catalog.buscarSerologia.match(action) &&
        !catalog.buscarGrupoABO.match(action) &&
        !catalog.buscarPruebasCruzadasEritrocitos.match(action)
    )
        return;
    const handlers = [
        {
            type: catalog.buscarBiometria.type,
            request: trazabilidadBolsasRequest.searchBiometria,
            setResponse: catalog.setBiometria,
            setFailure: catalog.buscarBiometriaFailed,
            message: 'No fue posible consultar Biometría.',
        },
        {
            type: catalog.buscarBiologiaMolecular.type,
            request: trazabilidadBolsasRequest.searchBiologiaMolecular,
            setResponse: catalog.setBiologiaMolecular,
            setFailure: catalog.buscarBiologiaMolecularFailed,
            message: 'No fue posible consultar Biología molecular.',
        },
        {
            type: catalog.buscarSerologia.type,
            request: trazabilidadBolsasRequest.searchSerologia,
            setResponse: catalog.setSerologia,
            setFailure: catalog.buscarSerologiaFailed,
            message: 'No fue posible consultar Serología.',
        },
        {
            type: catalog.buscarGrupoABO.type,
            request: trazabilidadBolsasRequest.searchGrupoABO,
            setResponse: catalog.setGrupoABO,
            setFailure: catalog.buscarGrupoABOFailed,
            message: 'No fue posible consultar Grupo ABO directa inversa RH.',
        },
        {
            type: catalog.buscarPruebasCruzadasEritrocitos.type,
            request: trazabilidadBolsasRequest.searchPruebasCruzadasEritrocitos,
            setResponse: catalog.setPruebasCruzadasEritrocitos,
            setFailure: catalog.buscarPruebasCruzadasEritrocitosFailed,
            message: 'No fue posible consultar Pruebas cruzadas eritrocitos.',
        },
    ].find((handler) => handler.type === action.type);
    if (!handlers) return;
    const { request, setResponse, setFailure, message } = handlers;
    try {
        const response: _ResponseApi<_ResponseApiData<_TrazabilidadBiometria>> = yield call(
            request,
            action.payload,
        );
        if (response.success) {
            yield put(setResponse(trazabilidadBolsasMapper.laboratorioFromApi(response.data)));
        } else {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: response.errors?.[0]?.message ?? message,
                    type: 'error',
                }),
            );
            yield put(setFailure());
        }
    } catch {
        yield put(actions.general.setToast({ id: Date.now(), message, type: 'error' }));
        yield put(setFailure());
    }
}

function* buscarTab({ payload }: PayloadAction<_TrazabilidadRequest>) {
    const tabActivo: _TrazabilidadTab = yield select(
        (state: RootState) => state.bancoDeSangre.trazabilidadBolsas.tabActivo,
    );
    if (tabActivo === 'Fragmentaciones') {
        yield put(catalog.buscarFragmentaciones(payload));
    } else if (tabActivo === 'Biometría') {
        yield put(catalog.buscarBiometria(payload));
    } else if (tabActivo === 'Biología molecular') {
        yield put(catalog.buscarBiologiaMolecular(payload));
    } else if (tabActivo === 'Serología') {
        yield put(catalog.buscarSerologia(payload));
    } else if (tabActivo === 'Grupo ABO directa inversa RH') {
        yield put(catalog.buscarGrupoABO(payload));
    } else if (tabActivo === 'Pruebas cruzadas eritrocitos') {
        yield put(catalog.buscarPruebasCruzadasEritrocitos(payload));
    } else if (tabActivo === 'Componentes') {
        yield put(catalog.buscarComponentes(payload));
    } else if (tabActivo === 'Transfusiones') {
        yield put(catalog.buscarTransfusiones(payload));
    } else if (tabActivo === 'Solicitudes compatibilidad') {
        yield put(catalog.buscarSolicitudesCompatibilidad(payload));
    } else if (tabActivo === 'Reservaciones') {
        yield put(catalog.buscarReservaciones(payload));
    } else if (tabActivo === 'Movimientos') {
        yield put(catalog.buscarMovimientos(payload));
    }
}

export function* watchTrazabilidadBolsasSaga() {
    yield takeLatest(
        [catalog.buscarBolsa.type, catalog.searchBolsaProps.type, catalog.resetState.type],
        buscarBolsa,
    );
    const cancelSearch = [
        catalog.searchBolsaProps.type,
        catalog.setTabActivo.type,
        catalog.buscarBolsa.type,
        catalog.resetState.type,
    ];
    yield takeLatest([catalog.buscarFragmentaciones.type, ...cancelSearch], buscarFragmentaciones);
    yield takeLatest([catalog.buscarComponentes.type, ...cancelSearch], buscarComponentes);
    yield takeLatest([catalog.buscarTransfusiones.type, ...cancelSearch], buscarTransfusiones);
    yield takeLatest([catalog.buscarReservaciones.type, ...cancelSearch], buscarReservaciones);
    yield takeLatest([catalog.buscarMovimientos.type, ...cancelSearch], buscarMovimientos);
    yield takeLatest(
        [catalog.buscarSolicitudesCompatibilidad.type, ...cancelSearch],
        buscarSolicitudesCompatibilidad,
    );
    yield takeLatest(
        [
            catalog.buscarBiometria.type,
            catalog.buscarBiologiaMolecular.type,
            catalog.buscarSerologia.type,
            catalog.buscarGrupoABO.type,
            catalog.buscarPruebasCruzadasEritrocitos.type,
            ...cancelSearch,
        ],
        buscarLaboratorio,
    );
    yield takeLatest(catalog.buscarTab.type, buscarTab);
}
