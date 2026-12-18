import { call, fork, put, select, takeLatest } from 'redux-saga/effects';
import type { PayloadAction } from '@reduxjs/toolkit';

import { actions } from 'store/slices';
import { baseCatalogMapper } from 'src/utils/mappers/baseCatalogs';
import { ingresoRequest } from './ingresoRequest';
import { ingresMapper } from './ingresMapper';
import {
    getNumericId,
    getPrintLabelMessages,
    postPrintLabels,
    type _PrintLabelType,
} from 'utils/printLabels';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import type {
    _Donador,
    _DonadorResponseAPI,
    _FormIngresoState,
    _IngresoRequest,
    _IngresoSaveResponse,
    _RequestParamsDonador,
    _ResponseIngreso,
} from 'models/dashboard/ingreso/FormIngreso';
import type { RootState } from 'store/index';
import type { _RequestIngreso, _ResponseApiIngresoApi } from 'models/dashboard/ingreso';
import {
    getCatalogDependencies,
    getCatalogDependenciesValidation,
    getCatalogs,
} from '../../administracion/catalogos/baseCatalog/sagaCatalog';
import type {
    _ReportsAvailablesResponse,
    _ReprintLabelsDonadorRequest,
    _ReprintLabelsIngresoRequest,
} from 'models/general/reports';

const formIngreso = (state: RootState) => state.dashboard.ingreso.formIngreso;

function* printLabelsWorker(type: _PrintLabelType, id: number) {
    const toastId = Date.now();
    const { loadingMessage, errorMessage } = getPrintLabelMessages(type);

    yield put(
        actions.general.setToast({
            id: toastId,
            message: loadingMessage,
            type: 'info',
            duration: 15000,
        }),
    );

    try {
        yield call(postPrintLabels, type, id);
    } catch {
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: errorMessage,
                type: 'error',
            }),
        );
    } finally {
        yield put(actions.general.removeToast(toastId));
    }
}

function* getPreferences({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            ingresoRequest.getPreferences,
            payload,
        );
        if (response.success) {
            yield put(actions.dashboard.ingreso.ingreso.setOrderColumns(response.data));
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
        console.log('ERROR ORDERCOLUMNS CONECTOR ', error);
    }
}

function* getIngresosSaga(action: PayloadAction<_RequestIngreso>) {
    yield put(actions.dashboard.ingreso.ingreso.setIngresosLoading(true));

    try {
        const response: _ResponseApi<_ResponseApiIngresoApi> = yield call(
            ingresoRequest.getIngresos,
            action.payload,
        );

        if (response.success) {
            yield put(
                actions.dashboard.ingreso.ingreso.getOrderColumns(response.data.metadata.vista.id),
            );
            yield put(
                actions.dashboard.ingreso.ingreso.setIngresos(ingresMapper.fromApi(response.data)),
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
        console.error('Error obteniendo ingresos:', error);
    } finally {
        yield put(actions.dashboard.ingreso.ingreso.setIngresosLoading(false));
    }
}

function* getIngresoById({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_ResponseIngreso> = yield call(
            ingresoRequest.getIngresoById,
            payload,
        );

        if (response.success) {
            yield put(
                actions.dashboard.ingreso.formIngreso.setIngresoById({
                    data: response.data.ingreso,
                    usuarioCreo: response.data.usuarioCreo,
                    usuarioCreoFk: response.data.usuarioCreoFk,
                    usuarioModifico: response.data.usuarioModifico,
                    usuarioModificoFk: response.data.usuarioModificoFk,
                    fechaCreo: response.data.fechaCreo,
                    fechaModifico: response.data.fechaModifico,
                }),
            );
            yield put(
                actions.dashboard.ingreso.donadorBlobIngreso.getDonadorBlobById(
                    response.data.donador.donadorId ?? 0,
                ),
            );

            yield put(actions.dashboard.ingreso.formIngreso.setDonador(response.data.donador));
            if (response.data.paciente) {
                yield put(
                    actions.dashboard.ingreso.formIngreso.setPaciente(response.data.paciente),
                );
            }
        }
    } catch (error) {
        console.log('ERROR GET INGRESOS BY ID ', error);
    }
}

const { fromApiOrderColumns } = baseCatalogMapper;

function* getPreferencesDonador({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            ingresoRequest.getPreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.dashboard.ingreso.formIngreso.setOrderColumnsDonador(
                    fromApiOrderColumns(response.data),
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
        console.log('ERROR ORDERCOLUMNS DONADOR ', error);
    }
}

function* getValidateDonador({ payload }: PayloadAction<_DonadorResponseAPI>) {
    try {
        const response: _ResponseApi<_Donador> = yield call(
            ingresoRequest.getValidateDonador,
            payload.donadorId!,
        );
        if (response.success) {
            yield put(actions.dashboard.ingreso.formIngreso.setDonador(payload));
            yield put(actions.dashboard.ingreso.formIngreso.setShowModalSearchPredonante(false));
            yield put(actions.dashboard.ingreso.formIngreso.setPacienteSimilar(false));
            yield put(actions.dashboard.ingreso.formIngreso.resetDonador());
            yield put(
                actions.dashboard.ingreso.donadorBlobIngreso.getDonadorBlobById(payload.donadorId),
            );
        } else {
            yield put(actions.dashboard.ingreso.formIngreso.setPacienteSimilar(false));
            yield put(
                actions.dashboard.ingreso.formIngreso.setModalError({
                    messageError: response.errors[0].message,
                    showModalError: true,
                }),
            );
        }
    } catch (error) {
        console.log('ERROR EN VALIDAR DONADOR ', error);
    }
}

function* getSearchDonador({ payload }: PayloadAction<_RequestParamsDonador>) {
    try {
        let response: _ResponseApi<_ResponseApiData<_Donador>>;
        const { pacienteSimilar, pacienteSimilarProps }: _FormIngresoState =
            yield select(formIngreso);

        if (pacienteSimilar) {
            response = yield call(ingresoRequest.getSearchDonadorSimilar, {
                apellidoMaterno: pacienteSimilarProps.apeMaterno,
                apellidoPaterno: pacienteSimilarProps.apePaterno,
                nombre: pacienteSimilarProps.nombre,
                page: payload.page,
                pageSize: payload.pageSize,
            });
        } else {
            response = yield call(ingresoRequest.getSearchDonador, payload);
        }
        if (response.success) {
            yield put(
                actions.dashboard.ingreso.formIngreso.getOrderColumnsDonador(
                    response.data.metadata.vista.id,
                ),
            );
            yield put(actions.dashboard.ingreso.formIngreso.setSearchDonador(response.data));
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
        console.log('ERROR EN SEARCHDONADOR ', error);
    }
}

function* setIngreso({ payload }: PayloadAction<_IngresoRequest>) {
    yield put(actions.dashboard.ingreso.formIngreso.setLoadingSubmit(true));

    try {
        const isEditing = Boolean(payload.ingreso.ingresoId);
        const { donadorSelect } = yield select(
            (state: RootState) => state.dashboard.ingreso.formIngreso,
        );
        const { localFirmas } = yield select((state: RootState) => state.firmas);

        const { fingerPrintsBase64Array, donador, fotoModificada } = yield select(
            (state: RootState) => state.dashboard.ingreso.donadorBlobIngreso,
        );

        const hayHuellas = fingerPrintsBase64Array.length > 0;

        const response: _ResponseApi<_IngresoSaveResponse> = yield call(
            ingresoRequest.setIngreso,
            payload,
        );

        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: isEditing ? 'Ingreso actualizado.' : 'Ingreso creado.',
                    type: 'success',
                }),
            );
            const ingresoId =
                getNumericId(response.data, ['ingreso.ingresoId', 'ingresoId']) ||
                payload.ingreso.ingresoId;
            if (!isEditing && ingresoId) {
                yield fork(printLabelsWorker, 'ingreso', ingresoId);
            }
            if (ingresoId && (localFirmas.donador || localFirmas.medico)) {
                yield put(
                    actions.firmas.guardarFirmas({
                        ingresoFk: ingresoId,
                        firmasState: localFirmas,
                        tipo: 'ingreso',
                    }),
                );
            }
            if (hayHuellas || fotoModificada) {
                yield put(
                    actions.dashboard.ingreso.donadorBlobIngreso.createOrUpdateDonadorBlob({
                        donadorFk: response.data?.donador?.donadorId ?? donadorSelect?.donadorId,
                        dedoFk: hayHuellas ? donador.dedoFk : undefined,
                        datos: hayHuellas ? fingerPrintsBase64Array : undefined,
                        imagen: fotoModificada ? donador.fotoDonador : undefined,
                        donadorFotoId: donador.donadorFotoId,
                    }),
                );
            }
            yield put(
                actions.dashboard.ingreso.donadorBlobIngreso.setDonador({
                    ...donador,
                    dedoFk: 0,
                }),
            );
            yield put(
                actions.dashboard.tabs.closeTab(
                    isEditing ? 'inicio/editarIngreso' : 'inicio/agregarIngreso',
                ),
            );
        } else {
            const message =
                response.errors?.[0]?.message ?? 'No fue posible actualizar el ingreso.';
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message,
                    type: message.includes('permiso para editar') ? 'warning' : 'error',
                }),
            );
        }
    } catch (error) {
        console.log('ERROR EN SEARCHDONADOR ', error);
    } finally {
        yield put(actions.dashboard.ingreso.formIngreso.setLoadingSubmit(false));
    }
}

function* setUpdateOrderColumns({ payload }: PayloadAction<_OrderColumnsRequest[]>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            ingresoRequest.updatePreferences,
            payload,
        );
        if (response.success) {
            yield put(actions.dashboard.ingreso.ingreso.getOrderColumns(payload[0].vistaId));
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

function* getReportsAvailables() {
    try {
        const response: _ResponseApi<_ReportsAvailablesResponse> = yield call(
            ingresoRequest.getReportsAvailables,
        );
        if (response.success) {
            yield put(actions.dashboard.ingreso.ingreso.setReportsAvailables(response.data));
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
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Servicio no disponible.',
                type: 'error',
            }),
        );
    }
}

function* reprintLabelsIngreso({ payload }: PayloadAction<_ReprintLabelsIngresoRequest>) {
    try {
        const response: _ResponseApi<unknown> = yield call(
            ingresoRequest.reprintLabelsIngreso,
            payload,
        );
        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Imprimiendo etiquetas de ingreso en segundo plano...',
                    type: 'info',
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
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Servicio no disponible.',
                type: 'error',
            }),
        );
    }
}

function* getDonadorReportsAvailables({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_ReportsAvailablesResponse> = yield call(
            ingresoRequest.getDonadorReportsAvailables,
            payload,
        );
        if (response.success) {
            yield put(actions.dashboard.ingreso.ingreso.setReportsAvailables(response.data));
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
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Servicio no disponible.',
                type: 'error',
            }),
        );
    }
}

function* reprintLabelsDonador({ payload }: PayloadAction<_ReprintLabelsDonadorRequest>) {
    try {
        const response: _ResponseApi<unknown> = yield call(
            ingresoRequest.reprintLabelsDonador,
            payload,
        );
        if (!response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: response.errors[0].message,
                    type: 'error',
                }),
            );
        }
    } catch (error) {
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Servicio no disponible.',
                type: 'error',
            }),
        );
    }
}

export function* watchIngresoSagas() {
    yield takeLatest(
        actions.dashboard.ingreso.formIngreso.getCatalogDependencies.type,
        getCatalogDependencies(actions.dashboard.ingreso.formIngreso.setCatalogDependencies),
    );
    yield takeLatest(
        actions.dashboard.ingreso.formIngreso.getCatalogDependenciesValidation.type,
        getCatalogDependenciesValidation(
            actions.dashboard.ingreso.formIngreso.setCatalogDependenciesValidation,
        ),
    );
    yield takeLatest(actions.dashboard.ingreso.formIngreso.getCatalogs.type, getCatalogs);
    yield takeLatest(
        actions.dashboard.ingreso.formIngreso.getOrderColumnsDonador.type,
        getPreferencesDonador,
    );
    yield takeLatest(
        actions.dashboard.ingreso.formIngreso.getValidateDonador.type,
        getValidateDonador,
    );
    yield takeLatest(actions.dashboard.ingreso.ingreso.getOrderColumns.type, getPreferences);
    yield takeLatest(actions.dashboard.ingreso.ingreso.getIngresos.type, getIngresosSaga);
    yield takeLatest(actions.dashboard.ingreso.formIngreso.getSearchDonador.type, getSearchDonador);
    yield takeLatest(actions.dashboard.ingreso.formIngreso.setIngreso.type, setIngreso);
    yield takeLatest(actions.dashboard.ingreso.formIngreso.getIngresoById.type, getIngresoById);
    yield takeLatest(
        actions.dashboard.ingreso.ingreso.setUpdateOrderColumns.type,
        setUpdateOrderColumns,
    );
    yield takeLatest(actions.dashboard.ingreso.ingreso.getReportsAvailables, getReportsAvailables);
    yield takeLatest(actions.dashboard.ingreso.ingreso.reprintLabelsIngreso, reprintLabelsIngreso);
    yield takeLatest(
        actions.dashboard.ingreso.ingreso.getDonadorReportsAvailables,
        getDonadorReportsAvailables,
    );
    yield takeLatest(actions.dashboard.ingreso.ingreso.reprintLabelsDonador, reprintLabelsDonador);
}
