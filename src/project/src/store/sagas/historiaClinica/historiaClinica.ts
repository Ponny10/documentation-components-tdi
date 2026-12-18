import { call, put, select, takeLatest } from 'redux-saga/effects';
import { type PayloadAction } from '@reduxjs/toolkit';

import { actions } from 'store/slices';
import { historiaClinicaRequest } from './historiaClinicaRequest';
import type {
    _EncuestaHCResponse,
    _ExploracionHCRespuesta,
    _HistoriaClinicaLoadingKey,
    _HistoriaClinicaRequest,
    _HistoriaClinicaResponse,
    _HistoriaClinicaState,
    _MedicionesHCResponse,
    _MedidaHCRespuesta,
    _MotivoRechazoResponse,
    _PayloadAutorizarHistoriaClinica,
    _ReporteHistoriaClinicaResponse,
    _Respuesta,
} from 'models/historiaClinica';
import type { RootState } from 'store/index';
import type { _FirmasState } from 'models/general/firmas';
import { apiCall, withLoading } from 'src/utils/sagaUtils';

const loading = (key: _HistoriaClinicaLoadingKey) => (value: boolean) =>
    actions.historiaClinica.setLoading({ key, value });

function* getHistoriaClinica({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_HistoriaClinicaResponse> = yield call(
            historiaClinicaRequest.getHistoriaClinica,
            payload,
        );

        if (response.success) {
            const {
                encuestaIngresoResultDto,
                seccionesRespuestaDto,
                motivoRechazoDto,
                ingresoDetailsDto,
            } = response.data;

            yield put(actions.historiaClinica.setIngreso(ingresoDetailsDto.ingreso));
            yield put(actions.historiaClinica.setDonador(ingresoDetailsDto.donador));
            yield put(actions.historiaClinica.setPaciente(ingresoDetailsDto.paciente));

            // --- Encuesta ---
            const respuestasMap: Record<number, _Respuesta> = {};
            encuestaIngresoResultDto.secciones.forEach((seccion) => {
                seccion.preguntas.forEach((pregunta) => {
                    const respuesta = pregunta.respuestas?.[0];
                    if (respuesta) {
                        respuestasMap[respuesta.encuestaRespuestaId] = {
                            encuestaRespuestaId: respuesta.encuestaRespuestaId,
                            encuestaOpcionFk: respuesta.encuestaOpcionFk,
                            valor: respuesta.valor,
                        };
                    }
                });
            });

            yield put(actions.historiaClinica.setRespuestaIniciales(respuestasMap));
            yield put(actions.historiaClinica.setEncuesta(encuestaIngresoResultDto));

            // --- Mediciones ---
            const medidasMap: Record<number, _MedidaHCRespuesta> = {};
            const exploracionesMap: Record<number, _ExploracionHCRespuesta> = {};

            seccionesRespuestaDto.medidaRespuestas.forEach((medida) => {
                medidasMap[medida.medidasRespuestasId] = medida;
            });
            seccionesRespuestaDto.exploracionRespuestas.forEach((exploracion) => {
                exploracionesMap[exploracion.exploracionRespuestaId] = exploracion;
            });

            yield put(actions.historiaClinica.setMedicionesHCIniciales(medidasMap));
            yield put(actions.historiaClinica.setExploracionesHCIniciales(exploracionesMap));
            yield put(actions.historiaClinica.setMedicionesHC(seccionesRespuestaDto));

            // --- Motivo de rechazo ---
            const tipoRechazo = motivoRechazoDto.motivoRechazo?.tipoRechazoFk ?? null;

            yield put(
                actions.historiaClinica.setMotivoRechazo({
                    ...motivoRechazoDto,
                    tipoRechazo,
                }),
            );

            if (tipoRechazo) {
                yield put(actions.historiaClinica.getMotivosRechazoPorTipo(tipoRechazo));
            }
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
        console.error('Error al obtener historia clínica', error);
    }
}

function* getEncuesta({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_EncuestaHCResponse> = yield call(
            historiaClinicaRequest.getEncuesta,
            payload,
        );

        if (response.success) {
            const respuestasMap: Record<number, _Respuesta> = {};

            response.data.secciones.forEach((seccion) => {
                seccion.preguntas.forEach((pregunta) => {
                    const respuesta = pregunta.respuestas?.[0];

                    if (respuesta) {
                        respuestasMap[respuesta.encuestaRespuestaId] = {
                            encuestaRespuestaId: respuesta.encuestaRespuestaId,
                            encuestaOpcionFk: respuesta.encuestaOpcionFk,
                            valor: respuesta.valor,
                        };
                    }
                });
            });
            yield put(actions.historiaClinica.setRespuestaIniciales(respuestasMap));
            yield put(actions.historiaClinica.setEncuesta(response.data));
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
        console.error('Error para obtener encuesta HC', error);
    }
}

function* getMedicionesHC({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_MedicionesHCResponse> = yield call(
            historiaClinicaRequest.getMedicionesHC,
            payload,
        );

        if (response.success) {
            const medidasMap: Record<number, _MedidaHCRespuesta> = {};
            const exploracionesMap: Record<number, _ExploracionHCRespuesta> = {};

            response.data.medidaRespuestas.forEach((medida) => {
                medidasMap[medida.medidasRespuestasId] = medida;
            });
            response.data.exploracionRespuestas.forEach((exploracion) => {
                exploracionesMap[exploracion.exploracionRespuestaId] = exploracion;
            });

            yield put(actions.historiaClinica.setMedicionesHCIniciales(medidasMap));
            yield put(actions.historiaClinica.setExploracionesHCIniciales(exploracionesMap));
            yield put(actions.historiaClinica.setMedicionesHC(response.data));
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
        console.error('Error para obtener mediciones HC', error);
    }
}

function* getTipoRechazo() {
    try {
        const response: _ResponseApi<_ItemCatalog[]> = yield call(
            historiaClinicaRequest.getTipoRechazo,
        );

        if (response.success) {
            yield put(actions.historiaClinica.setTipoRechazo(response.data));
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
        console.error('Error para obtener tipo rechazo HC', error);
    }
}

function* getMotivoRechazo({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_MotivoRechazoResponse> = yield call(
            historiaClinicaRequest.getIngresoRechazo,
            payload,
        );

        if (response.success) {
            const tipoRechazo =
                typeof response.data.motivoRechazo === 'object'
                    ? (response.data.motivoRechazo?.tipoRechazoFk ?? null)
                    : null;

            yield put(
                actions.historiaClinica.setMotivoRechazo({
                    ...response.data,
                    tipoRechazo,
                }),
            );
            if (tipoRechazo) {
                yield put(actions.historiaClinica.getMotivosRechazoPorTipo(tipoRechazo));
            }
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
        console.error('Error para obtener Ingreso Rechazo HC', error);
    }
}

function* getMotivosRechazoPorTipo({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<_ItemCatalog[]> = yield call(
            historiaClinicaRequest.getMotivosRechazoPorTipo,
            payload,
        );

        if (response.success) {
            yield put(actions.historiaClinica.setMotivosRechazo(response.data));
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
        console.error('Error para obtener motivos de rechazo HC', error);
    }
}

const historiaCliniaState = (state: RootState) => state.historiaClinica;

function* guardarHistoriaClinica({ payload }: PayloadAction<number>) {
    try {
        const {
            exploracionEditadas,
            medidasEditadas,
            motivoRechazo,
            respuestaEncuesta,
            tipoRechazoList,
        }: _HistoriaClinicaState = yield select(historiaCliniaState);

        const firmasState: _FirmasState = yield select((state: RootState) => state.firmas);

        const medidaRespuestas = Object.values(medidasEditadas);

        console.log(medidasEditadas, 'medidasEditadas');

        const exploracionRespuestas = Object.values(exploracionEditadas);
        const motivoRechazoId =
            typeof motivoRechazo.motivoRechazo === 'object'
                ? motivoRechazo.motivoRechazo?.id
                : motivoRechazo.motivoRechazo;
        const rechazado = Boolean(motivoRechazo.rechazado ?? motivoRechazoId);
        const tipoRechazoSeleccionado = tipoRechazoList.find(
            ({ id }) => id === Number(motivoRechazo.tipoRechazo),
        );
        const esTemporal =
            tipoRechazoSeleccionado?.descripcion
                .normalize('NFD')
                .replace(/[\u0300-\u036f]/g, '')
                .toUpperCase() === 'TEMPORAL';

        if (rechazado && !motivoRechazo.tipoRechazo) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'El tipo de rechazo es obligatorio.',
                    type: 'error',
                }),
            );
            return;
        }

        if (rechazado && !motivoRechazoId) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'El motivo de rechazo es obligatorio.',
                    type: 'error',
                }),
            );
            return;
        }

        if (
            rechazado &&
            esTemporal &&
            (!Number.isSafeInteger(Number(motivoRechazo.ingreso.diasRechazo)) ||
                Number(motivoRechazo.ingreso.diasRechazo) <= 0)
        ) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Los días de rechazo son obligatorios para un rechazo temporal.',
                    type: 'error',
                }),
            );
            return;
        }
        const encuestaRespuestas = Object.values(respuestaEncuesta).map((respuesta) => ({
            encuestaRespuestaId: respuesta.encuestaRespuestaId,
            encuestaOpcionFk: respuesta.encuestaOpcionFk,
            ...(respuesta.encuestaOpcionFk == null && {
                valor:
                    respuesta.valor === null || respuesta.valor === undefined
                        ? null
                        : String(respuesta.valor),
            }),
        }));

        const payloadProps: _HistoriaClinicaRequest = {
            ingresoRespuestas: {
                exploracionRespuestas: exploracionRespuestas.map((res) => ({
                    id: res.exploracionRespuestaId,
                    dto: { respuesta: res.respuesta },
                })),
                medidaRespuestas: medidaRespuestas.map((res) => ({
                    id: res.medidasRespuestasId,
                    dto: { respuesta: res.respuesta },
                })),
            },
            encuestaRespuestas: {
                respuestaEncuestas: encuestaRespuestas,
            },
            ingresoId: payload,
            motivoRechazo: {
                ingreso: {
                    diasRechazo: motivoRechazo.ingreso.diasRechazo ?? 0,
                    complemento: motivoRechazo.ingreso.complemento,
                    comentarios: motivoRechazo.ingreso.comentarios,
                    medicoEvaluoFk: motivoRechazo.ingreso.medicoEvaluoFk ?? null,
                },
                tipoDonador: {
                    id: motivoRechazo.tipoDonador.id,
                },
                motivoRechazo: {
                    id: motivoRechazoId ?? 0,
                },
                rechazado,
            },
        };

        const response: _ResponseApi<unknown> = yield call(
            historiaClinicaRequest.guardarHistoriaClinica,
            payloadProps,
        );

        if (response.success) {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Historia clínica actualizada.',
                    type: 'success',
                }),
            );
            if (firmasState.localFirmas.donador || firmasState.localFirmas.medico) {
                yield put(
                    actions.firmas.guardarFirmas({
                        firmasState,
                        ingresoFk: payload,
                        tipo: 'historiaClinica',
                    }),
                );
            }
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
        console.error('Error para actualizar HC', error);
    }
}

function* autorizarHistoriaClinica({ payload }: PayloadAction<_PayloadAutorizarHistoriaClinica>) {
    const response = yield* apiCall(historiaClinicaRequest.autorizarHistoriaClinica, payload);

    if (response) {
        yield put(actions.historiaClinica.getHistoriaClinica(payload.id));
        yield put(actions.historiaClinica.setShowImprimirReporte(true));
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Historia clínica autorizada.',
                type: 'success',
            }),
        );
    }
}

function* visualizarReporte({ payload }: PayloadAction<number>) {
    const response = yield* apiCall(historiaClinicaRequest.visualizarReporteLocalImpresiones, {
        id: payload,
    });

    if (!response) return;

    const url = response.data.url;

    if (url) {
        window.open(url, '_blank', 'noopener,noreferrer');
    }
}

function* imprimirReporte({ payload }: PayloadAction<number>) {
    const response = yield* apiCall(historiaClinicaRequest.imprimirReporteLocalImpresiones, {
        id: payload,
    });

    if (response) {
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Reporte enviado a impresión.',
                type: 'success',
            }),
        );
    }
}

export function* watchHistoriaClinicaSagas() {
    yield takeLatest(actions.historiaClinica.getEncuesta.type, getEncuesta);
    yield takeLatest(actions.historiaClinica.getMedicionesHC.type, getMedicionesHC);
    yield takeLatest(actions.historiaClinica.getTipoRechazo.type, getTipoRechazo);
    yield takeLatest(
        actions.historiaClinica.getMotivosRechazoPorTipo.type,
        getMotivosRechazoPorTipo,
    );
    yield takeLatest(actions.historiaClinica.getMotivoRechazo.type, getMotivoRechazo);
    yield takeLatest(
        actions.historiaClinica.guardarHistoriaClinica.type,
        withLoading(loading('guardar'), guardarHistoriaClinica),
    );
    yield takeLatest(actions.historiaClinica.getHistoriaClinica.type, getHistoriaClinica);
    yield takeLatest(
        actions.historiaClinica.autorizarHistoriaClinica.type,
        withLoading(loading('autorizar'), autorizarHistoriaClinica),
    );
    yield takeLatest(
        actions.historiaClinica.visualizarReporte.type,
        withLoading(loading('visualizarReporte'), visualizarReporte),
    );
    yield takeLatest(
        actions.historiaClinica.imprimirReporte.type,
        withLoading(loading('imprimirReporte'), imprimirReporte),
    );
}
