import type { PayloadAction } from '@reduxjs/toolkit';
import { all, call, put, select, takeEvery, takeLatest } from 'redux-saga/effects';

import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import type {
    _SearchBolsa,
    _SearchBolsaResponse,
    _SolicitudCancelRequest,
    _SolicitudCreateRequest,
    _SolicitudEventosAdversosRequest,
    _SolicitudLoadingKey,
    _SolicitudImpresionResponse,
    _SolicitudImpresionTipo,
    _SolicitudVisualizacionResponse,
    _SolicitudPaciente,
    _SolicitudPacienteSearchRequest,
    _SolicitudRow,
    _SolicitudSearchRequest,
    _SolicitudTransfusion,
    _SolicitudTransfusionRequest,
    _SolicitudTransfusionUnit,
    _TransfusionesRequest,
} from 'models/dashboard/solicitud';
import {
    getCatalogDependencies,
    getCatalogDependenciesValidation,
    getCatalogs,
} from 'store/sagas/administracion/catalogos/baseCatalog/sagaCatalog';
import type { RootState } from 'store/index';
import { actions } from 'store/slices';
import { apiCall, withLoading } from 'src/utils/sagaUtils';
import { getNumericId } from 'utils/printLabels';
import { solicitudRequest } from './solicitudRequest';
import { transfusionesRequest } from '../transfusiones/transfusionesRequest';

const loading = (key: _SolicitudLoadingKey) => (value: boolean) =>
    actions.dashboard.solicitud.setLoading({ key, value });

function* showToast(message: string, type: 'error' | 'success' | 'warning' | 'info') {
    yield put(actions.general.setToast({ id: crypto.randomUUID(), message, type }));
}

const withImpresionLoading = (
    tipo: _SolicitudImpresionTipo,
    worker: (action: PayloadAction<number>) => Generator,
) =>
    function* (action: PayloadAction<number>) {
        const pending: number[] = yield select(
            (state: RootState) => state.dashboard.solicitud.impresionesEnProceso[tipo],
        );
        if (pending.includes(action.payload)) return;
        if (!Number.isInteger(action.payload) || action.payload <= 0) {
            yield* showToast('No se recibió un ID válido para la impresión.', 'warning');
            return;
        }
        yield* withLoading(
            (value) =>
                actions.dashboard.solicitud.setImpresionLoading({
                    tipo,
                    id: action.payload,
                    value,
                }),
            worker,
        )(action);
    };

function* printDocumento(
    id: number,
    request: (id: number) => Promise<_ResponseApi<_SolicitudImpresionResponse>>,
    nombre: string,
    entidad = 'solicitud',
) {
    yield* showToast(`Enviando ${nombre} de ${entidad} ${id} a impresión...`, 'info');
    const response = yield* apiCall<_SolicitudImpresionResponse>(request, id, {
        errorMessage: `No fue posible imprimir ${nombre} de ${entidad} ${id}. Los datos permanecen guardados.`,
        errorType: 'warning',
    });
    if (!response) return;

    const datos = response.data?.datos ?? [];
    const noimpresas = datos.flatMap((item) => item.noimpresas);
    const impresas = datos.flatMap((item) => item.impresas);
    if (noimpresas.length) {
        yield* showToast(
            `${entidad} ${id}: no se imprimieron los siguientes formatos: ${noimpresas.join(', ')}.`,
            'warning',
        );
    } else if (!impresas.length) {
        yield* showToast(
            `El servicio no confirmó formatos impresos para ${nombre} de ${entidad} ${id}.`,
            'warning',
        );
    } else {
        yield* showToast(
            `Impresión de ${nombre} de ${entidad} ${id} finalizada.`,
            'success',
        );
    }
}

function* imprimirEtiquetas({ payload }: PayloadAction<number>) {
    yield* printDocumento(payload, solicitudRequest.imprimirEtiquetas, 'etiquetas');
}

function* imprimirReporte({ payload }: PayloadAction<number>) {
    yield* printDocumento(payload, solicitudRequest.imprimirReporte, 'reporte');
}

function* imprimirEtiquetasCompatibilidad({ payload }: PayloadAction<number>) {
    yield* printDocumento(
        payload,
        solicitudRequest.imprimirEtiquetasCompatibilidad,
        'etiquetas',
        'compatibilidad',
    );
}

function* imprimirEtiquetasCruzada({ payload }: PayloadAction<number>) {
    yield* printDocumento(
        payload,
        solicitudRequest.imprimirEtiquetasCruzada,
        'etiquetas cruzadas',
        'compatibilidad',
    );
}

function* visualizarReporte({ payload }: PayloadAction<number>) {
    const response = yield* apiCall<_SolicitudVisualizacionResponse>(
        solicitudRequest.visualizarReporte,
        payload,
    );
    if (!response) return;
    if (!response.data.url?.trim()) {
        yield* showToast('El servicio no devolvió una URL para visualizar el reporte.', 'warning');
        return;
    }
    window.open(response.data.url, '_blank', 'noopener,noreferrer');
}

function* refreshSearch() {
    const query: _SolicitudSearchRequest = yield select(
        (state: RootState) => state.dashboard.solicitud.query,
    );
    yield put(actions.dashboard.solicitud.search(query));
}

function* search({ payload }: PayloadAction<_SolicitudSearchRequest>) {
    const response = yield* apiCall<_ResponseApiData<_SolicitudRow>>(
        solicitudRequest.search,
        payload,
    );
    if (!response) {
        yield put(actions.dashboard.solicitud.setSearchFailed());
        return;
    }
    yield put(actions.dashboard.solicitud.setSearch(response.data));
    const vistaId = response.data.metadata?.vista?.id ?? 0;
    if (vistaId) yield put(actions.dashboard.solicitud.getOrderColumns(vistaId));
}

function* getSolicitudCatalogos() {
    const [prioridades, estados, eventos]: [
        _ResponseApi<_ItemCatalog[]>,
        _ResponseApi<_ItemCatalog[]>,
        _ResponseApi<_ItemCatalog[]>,
    ] = yield all([
        call(solicitudRequest.getPrioridades),
        call(solicitudRequest.getEstados),
        call(solicitudRequest.getEventosAdversos),
    ]);
    yield put(
        actions.dashboard.solicitud.setSolicitudCatalogos({
            prioridades: prioridades.success ? prioridades.data : [],
            estados: estados.success ? estados.data : [],
            eventosAdversos: eventos.success ? eventos.data : [],
        }),
    );
}

function* searchDiagnosticos({ payload }: PayloadAction<string>) {
    try {
        const response: Awaited<ReturnType<typeof solicitudRequest.searchDiagnosticos>> =
            yield call(solicitudRequest.searchDiagnosticos, payload);
        const results = response.success
            ? (response.data.data?.results ?? response.data.results ?? [])
            : [];
        yield put(
            actions.dashboard.solicitud.setDiagnosticos(
                results.map((item) => ({
                    id: item.diagnosticoId ?? item.id,
                    descripcion: item.descripcion,
                })),
            ),
        );
    } catch {
        yield put(actions.dashboard.solicitud.setDiagnosticos([]));
    }
}

function* getSearchBolsa({ payload }: PayloadAction<_SearchBolsa>) {
    try {
        const response: _ResponseApi<_SearchBolsaResponse> = yield call(
            solicitudRequest.searchBolsa,
            payload,
        );
        if (response.success) {
            yield put(actions.dashboard.solicitud.setSearchBolsa(response.data));
            return;
        }

        yield put(actions.dashboard.solicitud.setSearchBolsa(null));
        const errorMessages = response.errors.map((error) => error.message).filter(Boolean);
        const message = errorMessages.join('\n') || 'No fue posible buscar la bolsa.';
        const folioOrden = message.match(/\borden\s+(\d+)\b/i)?.[1];
        yield put(
            actions.general.setToast({
                id: crypto.randomUUID(),
                message,
                type: 'error',
                ...(folioOrden
                    ? {
                          linkAction: {
                              label: `Abrir Laboratorio con folio ${folioOrden}`,
                              path: 'laboratorio',
                              value: folioOrden,
                          },
                          persistent: true,
                      }
                    : {}),
            }),
        );
    } catch {
        yield put(actions.dashboard.solicitud.setSearchBolsa(null));
        yield* showToast('No fue posible buscar la bolsa.', 'error');
    }
}

function* searchPacientes({ payload }: PayloadAction<_SolicitudPacienteSearchRequest>) {
    const response = yield* apiCall<_ResponseApiData<_SolicitudPaciente>>(
        solicitudRequest.searchPacientes,
        payload,
    );
    if (!response) {
        yield put(actions.dashboard.solicitud.setPacientesFailed());
        return;
    }
    yield put(actions.dashboard.solicitud.setPacientes(response.data));
}

function* create({ payload }: PayloadAction<_SolicitudCreateRequest>) {
    const response = yield* apiCall<_SolicitudRow>(solicitudRequest.create, payload);
    if (!response) return;

    yield put(actions.dashboard.solicitud.setMutationFinished('crear'));
    yield* showToast('Solicitud de transfusion agregada correctamente.', 'success');
    yield* refreshSearch();

    const solicitudId = getNumericId(response.data, ['solicitudId', 'SolicitudId']);
    if (solicitudId) {
        yield put(actions.dashboard.solicitud.imprimirEtiquetas(solicitudId));
        yield put(actions.dashboard.solicitud.imprimirReporte(solicitudId));
    } else {
        yield* showToast(
            'Solicitud guardada, pero no se recibió su ID para imprimir etiquetas y reporte.',
            'warning',
        );
    }
}

function* cancel({ payload }: PayloadAction<_SolicitudCancelRequest>) {
    const response = yield* apiCall<_SolicitudRow>(solicitudRequest.cancel, payload);
    if (!response) return;

    yield put(actions.dashboard.solicitud.setMutationFinished('cancelar'));
    yield* showToast('Solicitud cancelada correctamente.', 'success');
    yield* refreshSearch();
}

function* getTransfusionUnits({ payload }: PayloadAction<number>) {
    const response = yield* apiCall<_SolicitudTransfusionUnit[]>(
        solicitudRequest.getTransfusionUnits,
        payload,
    );
    yield put(actions.dashboard.solicitud.setTransfusionUnits(response?.data ?? []));
}

function* getTransfusiones({ payload }: PayloadAction<number>) {
    const unidadMedica: { id?: number } | undefined = yield select(
        (state: RootState) => state.auth.log.unidadMedica,
    );
    const response = yield* apiCall<_ResponseApiData<_SolicitudTransfusion>>(
        transfusionesRequest.searchTransfusiones,
        {
            page: 1,
            pageSize: 100,
            busqueda: '',
            externalUnidadMedicaId: unidadMedica?.id ?? 0,
            solicitudFk: payload,
        },
    );
    yield put(actions.dashboard.solicitud.setTransfusiones(response?.data.data?.results ?? []));
}

function* transfuse({ payload }: PayloadAction<_SolicitudTransfusionRequest>) {
    const response = yield* apiCall<_SolicitudRow>(solicitudRequest.transfuse, payload);
    if (!response) return;

    yield put(actions.dashboard.solicitud.setMutationFinished('transfundir'));
    yield* showToast('Transfusion registrada correctamente.', 'success');
    yield* refreshSearch();
}

function* saveEventosAdversos({ payload }: PayloadAction<_SolicitudEventosAdversosRequest>) {
    const response = yield* apiCall<_SolicitudRow>(solicitudRequest.saveEventosAdversos, payload);
    if (!response) return;

    yield put(actions.dashboard.solicitud.setMutationFinished('eventosAdversos'));
    yield* showToast('Eventos adversos registrados correctamente.', 'success');
    yield* refreshSearch();
}

function* guardarTransfusion({ payload }: PayloadAction<_TransfusionesRequest>) {
    const response = yield* apiCall(transfusionesRequest.add, payload);
    if (!response) return;

    yield put(actions.dashboard.solicitud.setMutationFinished('guardarFragmentacion'));
    yield* showToast('Transfusión registrada correctamente.', 'success');
    yield* refreshSearch();
}

function* getOrdenesLaboratorio({ payload }: PayloadAction<_SolicitudRow>) {
    const response = yield* apiCall<unknown[]>(
        solicitudRequest.getOrdenesLaboratorio,
        payload.solicitudId,
    );
    if (!response) return;

    if (!response.data?.length) {
        yield* showToast('La solicitud aun no tiene ordenes de laboratorio vinculadas.', 'warning');
    }
    yield put(
        actions.laboratorio.ordenesMultiples.setFilters({
            folio: '',
            ingreso: '',
            paciente: payload.paciente ?? '',
            tipoOrdenId: 3,
        }),
    );
    yield put(actions.laboratorio.ordenesMultiples.setCurrentPage(1));
    yield put(actions.dashboard.tabs.addTab({ path: 'laboratorio', label: 'Solicitudes' }));
    yield put(actions.dashboard.tabs.setActiveTab('laboratorio'));
}

function* getPreferences({ payload }: PayloadAction<number>) {
    const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
        solicitudRequest.getPreferences,
        payload,
    );
    if (response.success) yield put(actions.dashboard.solicitud.setOrderColumns(response.data));
}

function* savePreferences({ payload }: PayloadAction<_OrderColumnsRequest[]>) {
    if (!payload[0]?.vistaId) return;
    const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
        solicitudRequest.updatePreferences,
        payload,
    );
    if (response.success) {
        yield put(actions.dashboard.solicitud.setOrderColumns(response.data));
        yield* showToast('Preferencias de columnas actualizadas.', 'success');
    }
}

export function* watchSolicitudSagas() {
    yield takeEvery(
        actions.dashboard.solicitud.imprimirEtiquetasCompatibilidad.type,
        withImpresionLoading('compatibilidad', imprimirEtiquetasCompatibilidad),
    );
    yield takeEvery(
        actions.dashboard.solicitud.imprimirEtiquetasCruzada.type,
        withImpresionLoading('cruzada', imprimirEtiquetasCruzada),
    );
    yield takeEvery(
        actions.dashboard.solicitud.imprimirEtiquetas.type,
        withImpresionLoading('etiquetas', imprimirEtiquetas),
    );
    yield takeEvery(
        actions.dashboard.solicitud.imprimirReporte.type,
        withImpresionLoading('reporte', imprimirReporte),
    );
    yield takeEvery(
        actions.dashboard.solicitud.visualizarReporte.type,
        withImpresionLoading('visualizacion', visualizarReporte),
    );
    yield takeLatest(
        actions.dashboard.solicitud.getCatalogDependencies.type,
        getCatalogDependencies(actions.dashboard.solicitud.setCatalogDependencies),
    );
    yield takeLatest(
        actions.dashboard.solicitud.getCatalogDependenciesValidation.type,
        getCatalogDependenciesValidation(
            actions.dashboard.solicitud.setCatalogDependenciesValidation,
        ),
    );
    yield takeLatest(actions.dashboard.solicitud.getCatalogs.type, getCatalogs);
    yield takeLatest(actions.dashboard.solicitud.getSolicitudCatalogos.type, getSolicitudCatalogos);
    yield takeLatest(
        actions.dashboard.solicitud.search.type,
        withLoading(loading('search'), search),
    );
    yield takeLatest(
        actions.dashboard.solicitud.searchDiagnosticos.type,
        withLoading(loading('diagnosticos'), searchDiagnosticos),
    );
    yield takeLatest(
        actions.dashboard.solicitud.searchPacientes.type,
        withLoading(loading('pacientes'), searchPacientes),
    );
    yield takeLatest(
        actions.dashboard.solicitud.getSearchBolsa.type,
        withLoading(loading('searchBolsa'), getSearchBolsa),
    );
    yield takeLatest(actions.dashboard.solicitud.getOrderColumns.type, getPreferences);
    yield takeLatest(actions.dashboard.solicitud.saveOrderColumns.type, savePreferences);
    yield takeLatest(
        actions.dashboard.solicitud.getTransfusionUnits.type,
        withLoading(loading('transfusionUnits'), getTransfusionUnits),
    );
    yield takeLatest(
        actions.dashboard.solicitud.getTransfusiones.type,
        withLoading(loading('transfusiones'), getTransfusiones),
    );
    yield takeLatest(
        actions.dashboard.solicitud.create.type,
        withLoading(loading('crear'), create),
    );
    yield takeLatest(
        actions.dashboard.solicitud.cancel.type,
        withLoading(loading('cancelar'), cancel),
    );
    yield takeLatest(
        actions.dashboard.solicitud.transfuse.type,
        withLoading(loading('transfundir'), transfuse),
    );
    yield takeLatest(
        actions.dashboard.solicitud.saveEventosAdversos.type,
        withLoading(loading('eventosAdversos'), saveEventosAdversos),
    );
    yield takeLatest(
        actions.dashboard.solicitud.guardarTransfusion.type,
        withLoading(loading('guardarTransfusion'), guardarTransfusion),
    );
    yield takeLatest(
        actions.dashboard.solicitud.getOrdenesLaboratorio.type,
        withLoading(loading('ordenes'), getOrdenesLaboratorio),
    );
}
