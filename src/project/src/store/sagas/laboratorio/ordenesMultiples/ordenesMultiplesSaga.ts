import { call, put, select, spawn, takeLatest } from 'redux-saga/effects';
import type { PayloadAction } from '@reduxjs/toolkit';

import { actions } from 'store/slices';
import { ordenesMultiplesMapper } from './ordenesMultiplesMapper';
import { ordenesMultiplesRequest } from './ordenesMultiplesRequest';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import type { RootState } from 'store/index';
import type {
    _ConfirmActionItem,
    _ConfirmActionRequest,
    _DevalidateItem,
    _OrdenesMultiplesLoadingKey,
    _OrdenesMultiplesResponse,
    _RequestOrdenesMultiples,
    _UmbralCasillaResultadoResponse,
    _UpdateOrdenesMultiplesRequest,
} from 'models/laboratorio/ordenesMultiples';
import { catalogRequest } from 'store/sagas/administracion/catalogos/baseCatalog/requestCatalog';
import { handlersCatalogs } from 'store/sagas/administracion/catalogos/baseCatalog/handlers';
import { apiCall, withLoading } from 'src/utils/sagaUtils';
import type { _ImpresionResponse } from 'models/general/reports';

const pagination = (state: RootState) => state.laboratorio.ordenesMultiples.response.data.info;

const loading = (key: _OrdenesMultiplesLoadingKey) => (value: boolean) =>
    actions.laboratorio.ordenesMultiples.setLoading({ key, value });

function* imprimirEtiquetasPce(resultadoIds: number[]) {
    for (const resultadoId of resultadoIds) {
        const response = yield* apiCall<_ImpresionResponse>(
            ordenesMultiplesRequest.imprimirEtiquetasCompatibilidadResultado,
            resultadoId,
            {
                errorMessage: `Resultados guardados, pero no se pudieron imprimir las etiquetas del resultado ${resultadoId}.`,
                errorType: 'warning',
            },
        );
        if (!response) continue;
        const datos = response.data?.datos ?? [];
        const noimpresas = datos.flatMap((item) => item.noimpresas);
        const impresas = datos.flatMap((item) => item.impresas);
        yield put(
            actions.general.setToast({
                id: crypto.randomUUID(),
                type: noimpresas.length || !impresas.length ? 'warning' : 'success',
                message: noimpresas.length
                    ? `Resultado ${resultadoId}: no se imprimieron ${noimpresas.join(', ')}.`
                    : !impresas.length
                      ? `El servicio no confirmó etiquetas impresas para el resultado ${resultadoId}.`
                      : `Etiquetas del resultado ${resultadoId} impresas correctamente.`,
            }),
        );
    }
}

function* getPreferences({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            ordenesMultiplesRequest.getPreferences,
            payload,
        );
        if (response.success) {
            yield put(
                actions.laboratorio.ordenesMultiples.setOrderColumns(
                    ordenesMultiplesMapper.fromApiOrderColumns(response.data),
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
        console.log('ERROR ORDERCOLUMNS ORDENES MULTIPLES ', error);
    }
}

const getCatalogDependencies = (
    setActions: (data: _CatalogDependencies) => PayloadAction<_CatalogDependencies>,
) =>
    function* catalogDependencies({ payload }: PayloadAction<string>) {
        try {
            const response: _ResponseApi<_CatalogDependencies> = yield call(
                catalogRequest.getCatalogsDependencies,
                {
                    method: 'GET',
                    target: `api/VistaCatalogo?Context=${payload}`,
                },
            );
            if (response.success) {
                yield put(setActions?.(response.data));
            }
        } catch (error) {
            console.log('ERROR EN OBTENER DEPENDECIAS DE CATALOGOS ', error);
        }
    };

const getCatalogDependenciesValidation = (
    setActions: (data: _CatalogValidationResponse) => PayloadAction<_CatalogValidationResponse>,
) =>
    function* catalogDependenciesVaidation({ payload }: PayloadAction<_CatalogValidationRequest>) {
        try {
            const response: _ResponseApi<_CatalogValidationResponse> = yield call(
                catalogRequest.getCatalogsDependencies,
                {
                    method: 'POST',
                    target: `api/VistaValidacion`,
                    data: payload,
                },
            );
            if (response.success) {
                yield put(setActions?.(response.data));
            }
        } catch (error) {
            console.log('ERROR EN VALIDAR DEPENDECIAS DE CATALOGOS ', error);
        }
    };

function* getCatalogs({ payload }: PayloadAction<_CatalogValidationRequest>) {
    try {
        const response: _ResponseApi<_CatalogApiResponse> = yield call(
            catalogRequest.getCatalogsDependencies,
            {
                method: 'POST',
                target: `api/VistaCatalogo`,
                data: payload,
            },
        );
        if (response.success) {
            for (const [catalogName, catalogValue] of Object.entries(response.data)) {
                const handler = handlersCatalogs[catalogName];

                if (handler) {
                    yield* handler({
                        data: catalogValue.data,
                        lastUpdated: catalogValue.lastUpdated,
                    });
                }
            }
        }
    } catch (error) {
        console.log('ERROR EN OBTENER DEPENDECIAS DE CATALOGOS ', error);
    }
}

function* getSearchOrdenesMultiples({ payload }: PayloadAction<_RequestOrdenesMultiples>) {
    try {
        const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);

        const response: _ResponseApi<_ResponseApiData<_OrdenesMultiplesResponse>> = yield call(
            ordenesMultiplesRequest.getOrdenesMultiples,
            {
                ...payload,
                page: currentPage || 1,
                pageSize: pageSize || 10,
            },
        );
        if (response.success) {
            const updatedItems: _ConfirmActionItem[] = yield select(
                (state: RootState) => state.laboratorio.ordenesMultiples.updatedOrdenesMultiples,
            );
            const updatedById = new Map(updatedItems.map((item) => [item.resultadoId, item]));

            yield put(
                actions.laboratorio.ordenesMultiples.getOrderColumns(
                    response.data.metadata.vista.id,
                ),
            );

            const mapped = ordenesMultiplesMapper.fromApi({
                data: {
                    info: response.data.data.info,
                    results: response.data.data.results.map((item) => ({
                        ...item,
                        checked: false,
                        estudios: item.estudios.map((estudio) => ({
                            ...estudio,
                            analito: estudio.analito.map((analito) => {
                                const updated = updatedById.get(analito.resultadoId);
                                return {
                                    ...analito,
                                    value: updated?.dto?.resultado ?? analito.value,
                                    comentario: updated
                                        ? (updated.dto?.comentario ?? analito.comentario)
                                        : analito.comentario,
                                    isValidFromUI: updated?.dto?.validado ?? analito.isValid,
                                    checked: !!updated,
                                };
                            }),
                        })),
                        unidadMedica: item.unidadHospital,
                        bolsaClave: item.bolsaClave,
                    })),
                },
                metadata: response.data.metadata,
            });

            yield put(actions.laboratorio.ordenesMultiples.setSearchOrdenesMultiples(mapped));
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
        console.log('ERROR EN SEARCH ORDENES MULTIPLES ', error);
    }
}

function* updateOrdenesMultiples({ payload }: PayloadAction<_UpdateOrdenesMultiplesRequest>) {
    const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
    const filters: _RequestOrdenesMultiples = yield select(
        (state: RootState) => state.laboratorio.ordenesMultiples.filters,
    );
    const response = yield* apiCall(ordenesMultiplesRequest.updateOrdenesMultiples, payload);
    if (!response) {
        yield put(actions.laboratorio.ordenesMultiples.toggleAll({ checked: false }));
        return;
    }

    yield put(
        actions.general.setToast({
            id: crypto.randomUUID(),
            message: 'Resultados actualizados correctamente',
            type: 'success',
        }),
    );
    yield put(
        actions.laboratorio.ordenesMultiples.getSearchOrdenesMultiples({
            ...filters,
            page: currentPage,
            pageSize,
        }),
    );
    const resultadoIds = payload.Ordenes.flatMap((orden) =>
        orden.OrdenesEstudios.filter(
            (item) =>
                item.estudioClave === 'PCE' &&
                item.dto.validado &&
                Number.isInteger(item.ResultadoId) &&
                item.ResultadoId > 0,
        ).map((item) => item.ResultadoId),
    );
    if (resultadoIds.length) yield spawn(imprimirEtiquetasPce, resultadoIds);
}

function* devalidateOrdenesMultiples({
    payload,
}: PayloadAction<_ConfirmActionRequest<_DevalidateItem>>) {
    try {
        const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
        const filters: _RequestOrdenesMultiples = yield select(
            (state: RootState) => state.laboratorio.ordenesMultiples.filters,
        );
        const response: _ResponseApi<null> = yield call(
            ordenesMultiplesRequest.devalidateOrdenesMultiples,
            payload,
        );
        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Resultados desvalidados correctamente',
                    type: 'success',
                }),
            );
            yield put(
                actions.laboratorio.ordenesMultiples.getSearchOrdenesMultiples({
                    ...filters,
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
        console.log('ERROR EN DEVALIDATE ORDENES MULTIPLES ', error);
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Error al desvalidar los resultados, intenta de nuevo',
                type: 'error',
            }),
        );
        yield put(actions.laboratorio.ordenesMultiples.toggleAll({ checked: false }));
    }
}

function* getUmbralCasillaResultado() {
    try {
        const response: _ResponseApi<_UmbralCasillaResultadoResponse> = yield call(
            ordenesMultiplesRequest.getUmbralCasillaResultado,
        );
        if (response.success) {
            yield put(
                actions.laboratorio.ordenesMultiples.setUmbralCasillaResultados(response.data),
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
        console.log('ERROR EN UMBRAL CASILLA RESULTADO ORDENES MULTIPLES ', error);
    }
}

function* getVerifiedResult({
    payload,
}: PayloadAction<{
    resultado: string;
    interpretacionesRangoId: string;
    analitoId: number;
    ordenId: number;
    estudioId: number;
}>) {
    try {
        const response: _ResponseApi<{ colorHex: string }> = yield call(
            ordenesMultiplesRequest.getVerifiedResult,
            payload.resultado,
            payload.interpretacionesRangoId,
        );

        if (response.success) {
            yield put(
                actions.laboratorio.ordenesMultiples.setVerifiedResult({
                    analitoId: payload.analitoId,
                    verified: response.data.colorHex,
                    ordenId: payload.ordenId,
                    estudioId: payload.estudioId,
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
        console.log('ERROR EN GET VERIFIED RESULT ORDENES MULTIPLES ', error);
    }
}

function* asistirOrden({ payload }: PayloadAction<string>) {
    try {
        const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
        const {
            folio,
            paciente,
            unidadMedicaId,
            fechaCreoInicio,
            fechaCreoFin,
            estudioId,
            tipoOrdenId,
            esExterno,
            enviada,
            bolsaClave,
            bolsaClaveDesde,
            bolsaClaveHasta,
        } = yield select((state: RootState) => state.laboratorio.ordenesMultiples.filters);
        const response: _ResponseApi<null> = yield call(
            ordenesMultiplesRequest.asistirOrden,
            payload,
        );
        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Orden asistida correctamente',
                    type: 'success',
                }),
            );
            yield put(
                actions.laboratorio.ordenesMultiples.getSearchOrdenesMultiples({
                    folio: folio,
                    paciente: paciente,
                    unidadMedicaId: unidadMedicaId,
                    page: currentPage,
                    pageSize: pageSize,
                    fechaCreoInicio: fechaCreoInicio,
                    fechaCreoFin: fechaCreoFin,
                    estudioId: estudioId,
                    tipoOrdenId: tipoOrdenId,
                    esExterno: esExterno,
                    enviada: enviada,
                    bolsaClave,
                    bolsaClaveDesde,
                    bolsaClaveHasta,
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
        console.log('ERROR EN ASISTIR ORDEN ', error);
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Error al asistir la orden, intenta de nuevo',
                type: 'error',
            }),
        );
    }
}

function* cancelarOrden({
    payload,
}: PayloadAction<{
    id: number;
    data: { password: string; data: { motivoCancelacion: string | null } };
}>) {
    try {
        const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);
        const {
            folio,
            paciente,
            unidadMedicaId,
            fechaCreoInicio,
            fechaCreoFin,
            estudioId,
            tipoOrdenId,
            esExterno,
            enviada,
            bolsaClave,
            bolsaClaveDesde,
            bolsaClaveHasta,
        } = yield select((state: RootState) => state.laboratorio.ordenesMultiples.filters);
        const { id, data } = payload;
        const response: _ResponseApi<null> = yield call(
            ordenesMultiplesRequest.cancelOrden,
            id,
            data,
        );
        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Orden cancelada correctamente',
                    type: 'success',
                }),
            );
            yield put(
                actions.laboratorio.ordenesMultiples.getSearchOrdenesMultiples({
                    folio,
                    paciente,
                    unidadMedicaId,
                    page: currentPage,
                    pageSize,
                    fechaCreoInicio,
                    fechaCreoFin,
                    estudioId,
                    tipoOrdenId,
                    esExterno,
                    enviada,
                    bolsaClave,
                    bolsaClaveDesde,
                    bolsaClaveHasta,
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
        console.log('ERROR EN CANCELAR ORDEN ', error);
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Error al cancelar la orden, intenta de nuevo',
                type: 'error',
            }),
        );
    }
}

function* setUpdatetOrderColumns({ payload }: PayloadAction<_OrderColumnsRequest[]>) {
    try {
        const response: _ResponseApi<_OrderColumnsResponse[]> = yield call(
            ordenesMultiplesRequest.updatePreferences,
            payload,
        );
        if (response.success) {
            yield put(actions.laboratorio.ordenesMultiples.getOrderColumns(payload[0].vistaId));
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

export function* watchOrdenesMultiplesSagas() {
    yield takeLatest(
        actions.laboratorio.ordenesMultiples.getDependencies.type,
        getCatalogDependencies(actions.laboratorio.ordenesMultiples.setDependencies),
    );
    yield takeLatest(
        actions.laboratorio.ordenesMultiples.getDependenciesValidation.type,
        getCatalogDependenciesValidation(
            actions.laboratorio.ordenesMultiples.setDependenciesValidation,
        ),
    );
    yield takeLatest(actions.laboratorio.ordenesMultiples.getCatalogs.type, getCatalogs);
    yield takeLatest(actions.laboratorio.ordenesMultiples.getOrderColumns, getPreferences);
    yield takeLatest(
        actions.laboratorio.ordenesMultiples.setUpdatetOrderColumns,
        setUpdatetOrderColumns,
    );
    yield takeLatest(
        actions.laboratorio.ordenesMultiples.getSearchOrdenesMultiples,
        withLoading(loading('buscar'), getSearchOrdenesMultiples),
    );
    yield takeLatest(
        actions.laboratorio.ordenesMultiples.updateOrdenesMultiples,
        withLoading(loading('guardar'), updateOrdenesMultiples),
    );
    yield takeLatest(
        actions.laboratorio.ordenesMultiples.devalidateOrdenesMultiples,
        withLoading(loading('desvalidar'), devalidateOrdenesMultiples),
    );
    yield takeLatest(
        actions.laboratorio.ordenesMultiples.getUmbralCasillaResultados,
        getUmbralCasillaResultado,
    );
    yield takeLatest(actions.laboratorio.ordenesMultiples.getVerifiedResult, getVerifiedResult);
    yield takeLatest(
        actions.laboratorio.ordenesMultiples.asistirOrden,
        withLoading(loading('asistir'), asistirOrden),
    );
    yield takeLatest(
        actions.laboratorio.ordenesMultiples.cancelarOrden,
        withLoading(loading('cancelar'), cancelarOrden),
    );
}
