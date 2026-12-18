import { call, put, select, takeEvery, takeLatest } from 'redux-saga/effects';
import type { Action, PayloadAction } from '@reduxjs/toolkit';
import { format } from 'date-fns';

import { actions } from 'store/slices';
import { apiCall } from 'src/utils/sagaUtils';
import { equipoLISRequest, mantenimientoEquipoLISRequest } from './equipoRequest';
import { equipoMapper } from './equipoMapper';
import {
    getCatalogDependencies,
    getCatalogDependenciesValidation,
    getCatalogs,
} from '../baseCatalog/sagaCatalog';
import type { RootState } from 'store/index';
import type {
    _EquipoLIS,
    _EquipoLISResponse,
    _MantenimientosEquipoLISParams,
    _MantenimientoEquipoLIS,
    _MantenimientosEquipoLISState,
    _OperacionMantenimientoEquipoLIS,
} from 'models/administracion/catalogos/equipoLIS';
import type { _SchemaEquipo } from 'pages/administracion/catalogos/equipo/schemaEquipo';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';

const pagination = (state: RootState) =>
    state.administracion.catalogos.equipoReducer.response.data.info;

const selectMantenimientos = (state: RootState, equipoLISFk: number) =>
    state.administracion.catalogos.equipoReducer.mantenimientosPorEquipo[equipoLISFk];

function* buscarMantenimientos() {
    const mantenimientos = new Map<number, _MantenimientoEquipoLIS>();
    let totalPages = 1;

    try {
        for (let page = 1; page <= totalPages; page += 1) {
            const response: _ResponseApi<_ResponseApiData<_MantenimientoEquipoLIS>> = yield call(
                mantenimientoEquipoLISRequest.search,
                { page, pageSize: 100 },
            );
            if (!response.success) return null;

            const { info, results } = response.data.data;
            if (page > 1 && info.currentPage !== page) return null;

            for (const row of results) mantenimientos.set(row.mantenimientoEquipoLISId, row);
            totalPages = info.pages;
        }
        return [...mantenimientos.values()];
    } catch {
        return null;
    }
}

function* abrirMantenimientosEquipo(action: Action) {
    const equipoActions = actions.administracion.catalogos.equipoActions;
    if (!equipoActions.abrirMantenimientosEquipo.match(action)) return;

    const equipoLISFk = action.payload;
    const anterior: _MantenimientosEquipoLISState | undefined = yield select(
        selectMantenimientos,
        equipoLISFk,
    );
    const response = yield* apiCall(equipoLISRequest.getById, equipoLISFk);
    if (!response?.data) return;

    const { mantenimientos, ...equipo } = response.data;
    const actual: _MantenimientosEquipoLISState | undefined = yield select(
        selectMantenimientos,
        equipoLISFk,
    );
    if (actual === anterior && !actual?.ocupado) {
        yield put(
            equipoActions.actualizarMantenimientos({
                equipoLISFk,
                cambios: {
                    registros: mantenimientos ?? actual?.registros,
                    errorConsulta: !mantenimientos,
                },
            }),
        );
    }

    const params: _MantenimientosEquipoLISParams = {
        equipo: equipoMapper.fromApiItem(equipo),
        solicitudId: crypto.randomUUID(),
    };
    yield put(
        actions.dashboard.tabs.addTab({
            path: 'administracion/catalogos/equipolis',
            label: 'Equipo LIS',
            svg: 'equipolis',
            params,
        }),
    );
}

function* consultarProximosMantenimientos(action: Action) {
    const equipoActions = actions.administracion.catalogos.equipoActions;
    if (!equipoActions.consultarProximosMantenimientos.match(action)) return;

    const mantenimientos = yield* buscarMantenimientos();
    const hoy = format(new Date(), 'yyyy-MM-dd');
    const proximos = mantenimientos
        ?.filter((item) => item.fechaMantenimiento.slice(0, 10) >= hoy)
        .sort((a, b) => a.fechaMantenimiento.localeCompare(b.fechaMantenimiento));
    yield put(equipoActions.setProximosMantenimientos(proximos ?? null));
}

function* operarMantenimientos({ payload }: PayloadAction<_OperacionMantenimientoEquipoLIS>) {
    const { equipoLISFk, tipo } = payload;
    const { actualizarMantenimientos } = actions.administracion.catalogos.equipoActions;
    const anterior: _MantenimientosEquipoLISState | undefined = yield select(
        selectMantenimientos,
        equipoLISFk,
    );
    if (anterior?.ocupado) return;

    yield put(actualizarMantenimientos({ equipoLISFk, cambios: { ocupado: true } }));
    let registros = anterior?.registros;
    let altas = anterior?.altas ?? 0;

    try {
        if (tipo === 'agregar') {
            const response = yield* apiCall(mantenimientoEquipoLISRequest.add, {
                equipoLISFk,
                fechaMantenimiento: payload.fechaMantenimiento,
            });
            if (!response) return;

            const nuevos = response.data?.filter((row) => row.equipoLISFk === equipoLISFk) ?? [];
            const ids = new Set(nuevos.map((row) => row.mantenimientoEquipoLISId));
            registros = [
                ...nuevos,
                ...(registros ?? []).filter((row) => !ids.has(row.mantenimientoEquipoLISId)),
            ];
            altas += 1;
        } else if (tipo === 'eliminar') {
            const response = yield* apiCall(
                mantenimientoEquipoLISRequest.delete,
                payload.mantenimientoEquipoLISId,
            );
            if (!response) return;

            registros = registros?.filter(
                (row) => row.mantenimientoEquipoLISId !== payload.mantenimientoEquipoLISId,
            );
        }

        if (tipo !== 'consultar') {
            yield put(
                actions.general.setToast({
                    id: crypto.randomUUID(),
                    message:
                        tipo === 'agregar' ? 'Mantenimiento agregado.' : 'Mantenimiento eliminado.',
                    type: 'success',
                }),
            );
        }

        const response = yield* apiCall(
            equipoLISRequest.getById,
            equipoLISFk,
            { errorMessage: 'No se pudieron consultar los mantenimientos.' },
        );
        const mantenimientos = response?.data?.mantenimientos;
        yield put(
            actualizarMantenimientos({
                equipoLISFk,
                cambios: {
                    registros: mantenimientos ?? registros,
                    altas,
                    errorConsulta: !mantenimientos,
                },
            }),
        );
    } finally {
        yield put(actualizarMantenimientos({ equipoLISFk, cambios: { ocupado: false } }));
    }
}

function* getPreferences({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            equipoLISRequest.getPreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.equipoActions.setOrderColumns(
                    equipoMapper.fromApiOrderColumns(response.data),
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
        }
    } catch (error) {
        console.log('ERROR ORDERCOLUMNS ANTICOAGULANTE ', error);
    }
}

function* getSearchEquipos({ payload }: PayloadAction<_RequestParamsSearch>) {
    try {
        const response: _ResponseApi<_ResponseApiData<_EquipoLIS>> = yield call(
            equipoLISRequest.search,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.equipoActions.getOrderColumns(
                    response.data.metadata.vista.id,
                ),
            );
            yield put(
                actions.administracion.catalogos.equipoActions.setSearchEquipos(response.data),
            );
        } else {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: response.errors[0].message,
                    type: 'error',
                }),
            );
        }
    } catch (error) {
        console.log('ERROR EN SEARCH EQUIPO ', error);
    }
}

function* addEquipo({ payload }: PayloadAction<_SchemaEquipo>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_EquipoLISResponse> | null = yield* apiCall(
        equipoLISRequest.add,
        payload,
    );
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Equipo agregado correctamente.',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.equipoActions.getSearchEquipos({
                busqueda: '',
                page: currentPage,
                pageSize: pageSize,
            }),
        );
        yield put(actions.administracion.catalogos.equipoActions.setLoading(false));
    }
}

function* updateEquipo({ payload }: PayloadAction<_UpdateRequestCatalog<_SchemaEquipo>>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const response: _ResponseApi<_EquipoLISResponse> | null = yield apiCall(
        equipoLISRequest.update,
        payload,
    );
    if (response) {
        yield put(actions.general.setCatalogStatus('success'));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Equipo actualizado correctamente.',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.equipoActions.getSearchEquipos({
                busqueda: '',
                page: currentPage,
                pageSize: pageSize,
            }),
        );
        yield put(actions.administracion.catalogos.equipoActions.setLoading(false));
    }
}

function* viewManualPdf({ payload: equipoId }: PayloadAction<number>) {
    const pdfWindow = window.open('', '_blank');
    if (!pdfWindow) {
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Permite las ventanas emergentes para visualizar el manual.',
                type: 'warning',
            }),
        );
        return;
    }

    const response: _ResponseApi<Blob> = yield call(equipoLISRequest.getManualPdf, equipoId);
    if (!response.success) {
        pdfWindow.close();
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: response.errors[0]?.message ?? 'No se pudo obtener el manual.',
                type: 'error',
            }),
        );
        return;
    }

    const pdfUrl = URL.createObjectURL(response.data);
    pdfWindow.location.href = pdfUrl;
    pdfWindow.addEventListener('pagehide', () => URL.revokeObjectURL(pdfUrl), { once: true });
}

function* deleteManualPdf({ payload: equipoId }: PayloadAction<number>) {
    const response: _ResponseApi<unknown> = yield call(equipoLISRequest.deleteManualPdf, equipoId);
    if (!response.success) {
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: response.errors[0]?.message ?? 'No se pudo eliminar el manual.',
                type: 'error',
            }),
        );
        return;
    }

    yield put(actions.administracion.catalogos.equipoActions.setManualPdfDeleted(true));
    yield put(
        actions.general.setToast({
            id: Date.now(),
            message: 'Manual eliminado correctamente.',
            type: 'success',
        }),
    );
}

function* deleteEquipo({ payload }: PayloadAction<number>) {
    try {
        const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
        const response: _ResponseApi<_EquipoLISResponse> = yield call(
            equipoLISRequest.delete,
            payload,
        );
        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Equipo eliminado correctamente.',
                    type: 'success',
                }),
            );
            yield put(
                actions.administracion.catalogos.equipoActions.getSearchEquipos({
                    busqueda: '',
                    page: currentPage,
                    pageSize: pageSize,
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
        }
    } catch (error) {
        console.log('FALLO AL ELIMINAR EQUIPO ', error);
    }
}

function* setUpdatetOrderColumns({ payload }: PayloadAction<_OrderColumnsRequest[]>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            equipoLISRequest.updatePreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.administracion.catalogos.componenteActions.getOrderColumns(
                    payload[0].vistaId,
                ),
            );
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Preferencias de columnas actualizadas',
                    type: 'success',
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
        }
    } catch (error) {
        console.log('ERROR ACTUALIZAR PREFERENCIAS ', error);
    }
}

export function* watchEquipoSagas() {
    yield takeLatest(
        [
            actions.administracion.catalogos.equipoActions.abrirMantenimientosEquipo.type,
            actions.auth.log.resetSession.type,
        ],
        abrirMantenimientosEquipo,
    );
    yield takeLatest(
        [
            actions.administracion.catalogos.equipoActions.consultarProximosMantenimientos.type,
            actions.auth.log.resetSession.type,
        ],
        consultarProximosMantenimientos,
    );
    yield takeEvery(
        actions.administracion.catalogos.equipoActions.operarMantenimientos.type,
        operarMantenimientos,
    );
    yield takeLatest(
        actions.administracion.catalogos.equipoActions.getCatalogDependencies.type,
        getCatalogDependencies(
            actions.administracion.catalogos.equipoActions.setCatalogDependencies,
        ),
    );
    yield takeLatest(
        actions.administracion.catalogos.equipoActions.getCatalogDependenciesValidation.type,
        getCatalogDependenciesValidation(
            actions.administracion.catalogos.equipoActions.setCatalogDependenciesValidation,
        ),
    );
    yield takeLatest(actions.administracion.catalogos.equipoActions.getCatalogs.type, getCatalogs);
    yield takeLatest(
        actions.administracion.catalogos.equipoActions.getOrderColumns.type,
        getPreferences,
    );
    yield takeLatest(
        actions.administracion.catalogos.equipoActions.setUpdatetOrderColumns.type,
        setUpdatetOrderColumns,
    );
    yield takeLatest(
        actions.administracion.catalogos.equipoActions.getSearchEquipos.type,
        getSearchEquipos,
    );
    yield takeLatest(
        actions.administracion.catalogos.equipoActions.getSearchEquipos.type,
        getSearchEquipos,
    );
    yield takeLatest(actions.administracion.catalogos.equipoActions.addEquipo.type, addEquipo);
    yield takeLatest(
        actions.administracion.catalogos.equipoActions.updateEquipo.type,
        updateEquipo,
    );
    yield takeLatest(
        actions.administracion.catalogos.equipoActions.deleteEquipo.type,
        deleteEquipo,
    );
    yield takeLatest(
        actions.administracion.catalogos.equipoActions.viewManualPdf.type,
        viewManualPdf,
    );
    yield takeLatest(
        actions.administracion.catalogos.equipoActions.deleteManualPdf.type,
        deleteManualPdf,
    );
}
