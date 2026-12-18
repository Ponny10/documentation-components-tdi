import { useEffect, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import {
    solicitudProcesamientoEspecializadoSchema,
    type _SolicitudProcesamientoEspecializadoInput,
    type _SolicitudProcesamientoEspecializadoSchema,
} from './schemaProcesamientoEspecializado';
import { formatDateTime } from 'utils/formatDates';
import { itemCatalogToOptions } from './helpers';
import {
    fragmentacionToOptions,
    getDetalleRows,
    getTipoProcesamiento,
    indicationRank,
    isRelativeIndication,
    normalizeProcesamientoText,
    numberOrNull,
    optionalNumber,
    optionalText,
    selectedNumber,
    toLocalDateTimeInput,
    type _ProcesamientoFlowAction,
} from './procesamientoEspecializado/helpers';
import { DeleteDetalleModal } from './procesamientoEspecializado/components/DeleteDetalleModal';
import { FlowActionModal } from './procesamientoEspecializado/components/FlowActionModal';
import { IrradiacionFields } from './procesamientoEspecializado/components/IrradiacionFields';
import { LavadoFields } from './procesamientoEspecializado/components/LavadoFields';
import { ProcesamientosTable } from './procesamientoEspecializado/components/ProcesamientosTable';
import { ReconstituidoFields } from './procesamientoEspecializado/components/ReconstituidoFields';
import { SolicitudResumen } from './procesamientoEspecializado/components/SolicitudResumen';
import Button from 'components/Button';
import { Divider } from 'components/Divider';
import Form from 'components/Form';
import Modal from 'components/Modal';
import { Text } from 'components/Text';
import type { _Option } from 'models/components/select';
import type { _SolicitudRow } from 'models/dashboard/solicitud';
import type {
    _SolicitudProcesamientoCatalogos,
    _SolicitudProcesamientoCreateRequest,
    _SolicitudProcesamientoDetalleDeleteRequest,
    _SolicitudProcesamientoEspecializado,
    _SolicitudProcesamientoIniciarProcesoRequest,
    _SolicitudProcesamientoProcesarRequest,
    _SolicitudProcesamientoRechazarRequest,
    _SolicitudProcesamientoValidarRequest,
} from 'models/dashboard/solicitudProcesamientoEspecializado';

type _Props = {
    catalogos: _SolicitudProcesamientoCatalogos;
    componenteOptions: _Option[];
    grupoRhOptions: _Option[];
    grupoSanguineoOptions: _Option[];
    isOpen: boolean;
    list: _SolicitudProcesamientoEspecializado[];
    loading: boolean;
    medicoOptions: _Option[];
    onClose: () => void;
    onDeleteDetalle: (data: _SolicitudProcesamientoDetalleDeleteRequest) => void;
    onIniciarProceso: (data: _SolicitudProcesamientoIniciarProcesoRequest) => void;
    onProcesar: (data: _SolicitudProcesamientoProcesarRequest) => void;
    onRechazar: (data: _SolicitudProcesamientoRechazarRequest) => void;
    onSubmit: (data: _SolicitudProcesamientoCreateRequest) => void;
    onValidar: (data: _SolicitudProcesamientoValidarRequest) => void;
    saving: boolean;
    solicitud: _SolicitudRow | null;
    unidadMedica: string;
};

const defaultProcesarResult = {
    lavadoFragmentacionResultadoFk: '',
    reconstituidoSangreReconstituidaFk: '',
    irradiacionFragmentacionResultadoFk: '',
};

const defaultFormValues = (): _SolicitudProcesamientoEspecializadoSchema => ({
    procedimientoFk: 0,
    tipo: '',
    fechaHoraSolicitud: toLocalDateTimeInput(new Date()),
    observaciones: '',
    medicoValidaBancoFk: null,
    lavadoMotivoSolicitud: '',
    lavadoFragmentacionFk: 0,
    numeroLavados: '',
    lavadoFinalInvertido: false,
    reconstituidoMotivoSolicitud: '',
    horaEntregaFraccionamiento: '',
    grupoSanguineoMadreFk: null,
    grupoRhMadreFk: null,
    grupoSanguineoHijoFk: null,
    grupoRhHijoFk: null,
    paqueteFragmentacionFk: 0,
    plasmaFragmentacionFk: 0,
    irradiacionFragmentacionFk: 0,
    componenteFk: 0,
    fechaHoraEntregaIrradiacion: '',
    usuarioRecibeIrradiacionFk: null,
    indicacionesIrradiacionFks: [],
    otraIndicacion: '',
    otraIndicacionRequerida: false,
});

export const ModalProcesamientoEspecializado = ({
    catalogos,
    componenteOptions,
    grupoRhOptions,
    grupoSanguineoOptions,
    isOpen,
    list,
    loading,
    medicoOptions,
    onClose,
    onDeleteDetalle,
    onIniciarProceso,
    onProcesar,
    onRechazar,
    onSubmit,
    onValidar,
    saving,
    solicitud,
    unidadMedica,
}: _Props) => {
    const [deleteTarget, setDeleteTarget] =
        useState<_SolicitudProcesamientoDetalleDeleteRequest | null>(null);
    const [flowAction, setFlowAction] = useState<_ProcesamientoFlowAction | null>(null);
    const [medicoValidaBancoFk, setMedicoValidaBancoFk] = useState<number | null>(null);
    const [rechazoObservaciones, setRechazoObservaciones] = useState('');
    const [procesarResult, setProcesarResult] = useState(defaultProcesarResult);
    const [selectedHeaderId, setSelectedHeaderId] = useState<number | null>(null);

    const procedimientoOptions = useMemo(
        () => itemCatalogToOptions(catalogos.procedimientos),
        [catalogos.procedimientos],
    );
    const fragmentacionOptions = useMemo(
        () => fragmentacionToOptions(catalogos.fragmentaciones),
        [catalogos.fragmentaciones],
    );
    const paqueteOptions = useMemo(
        () => fragmentacionToOptions(catalogos.paquetesDisponibles),
        [catalogos.paquetesDisponibles],
    );
    const plasmaOptions = useMemo(
        () => fragmentacionToOptions(catalogos.plasmasDisponibles),
        [catalogos.plasmasDisponibles],
    );
    const indicacionesOrdenadas = useMemo(
        () =>
            [...catalogos.indicacionesIrradiacion].sort(
                (a, b) => indicationRank(a.descripcion) - indicationRank(b.descripcion),
            ),
        [catalogos.indicacionesIrradiacion],
    );
    const indicacionesAbsolutas = useMemo(
        () => indicacionesOrdenadas.filter((item) => !isRelativeIndication(item.descripcion)),
        [indicacionesOrdenadas],
    );
    const indicacionesRelativas = useMemo(
        () => indicacionesOrdenadas.filter((item) => isRelativeIndication(item.descripcion)),
        [indicacionesOrdenadas],
    );
    const activeHeader = useMemo(
        () =>
            selectedHeaderId
                ? list.find(
                      (item) =>
                          item.solicitudProcesamientoEspecializadoId === selectedHeaderId,
                  )
                : undefined,
        [list, selectedHeaderId],
    );
    const detalleRows = useMemo(
        () => (activeHeader ? getDetalleRows(activeHeader) : []),
        [activeHeader],
    );
    const activeStatus = normalizeProcesamientoText(activeHeader?.estatus);
    const canCapture = !activeHeader || activeStatus === 'CAPTURADA';
    const canValidar = Boolean(activeHeader && activeStatus === 'CAPTURADA' && detalleRows.length);
    const canRechazar = Boolean(
        activeHeader &&
            ['CAPTURADA', 'VALIDADA', 'EN_PROCESO'].includes(activeStatus),
    );
    const canIniciar = Boolean(activeHeader && activeStatus === 'VALIDADA');
    const canProcesar = Boolean(activeHeader && activeStatus === 'EN_PROCESO');
    const medicoValidaBanco = useMemo(
        () =>
            medicoOptions.find((item) => item.value == activeHeader?.medicoValidaBancoFk)?.label ??
            activeHeader?.medicoValidaBancoFk ??
            '',
        [activeHeader?.medicoValidaBancoFk, medicoOptions],
    );

    const methods = useForm<
        _SolicitudProcesamientoEspecializadoInput,
        unknown,
        _SolicitudProcesamientoEspecializadoSchema
    >({
        resolver: zodResolver(solicitudProcesamientoEspecializadoSchema),
        defaultValues: defaultFormValues(),
    });

    const procedimientoFk = methods.watch('procedimientoFk');
    const tipo = methods.watch('tipo');
    const indicacionesSeleccionadas = methods.watch('indicacionesIrradiacionFks');
    const showOtraIndicacion = methods.watch('otraIndicacionRequerida');

    useEffect(() => {
        if (!isOpen) return;
        setDeleteTarget(null);
        setFlowAction(null);
        setSelectedHeaderId(null);
        setMedicoValidaBancoFk(null);
        setRechazoObservaciones('');
        setProcesarResult(defaultProcesarResult);
        methods.reset(defaultFormValues());
    }, [isOpen, methods]);

    useEffect(() => {
        if (!isOpen) return;
        const nextValues = defaultFormValues();
        if (activeHeader) {
            nextValues.fechaHoraSolicitud = activeHeader.fechaHoraSolicitud
                ? toLocalDateTimeInput(new Date(activeHeader.fechaHoraSolicitud))
                : nextValues.fechaHoraSolicitud;
            nextValues.observaciones = activeHeader.observaciones ?? '';
        }
        methods.reset(nextValues);
    }, [activeHeader, isOpen, methods]);

    useEffect(() => {
        const selected = catalogos.procedimientos.find(
            (item) => item.id === Number(procedimientoFk),
        );
        const nextTipo = getTipoProcesamiento(selected?.descripcion);
        methods.setValue('tipo', nextTipo, {
            shouldDirty: true,
            shouldTouch: true,
            shouldValidate: true,
        });
        if (nextTipo) methods.clearErrors('procedimientoFk');
    }, [catalogos.procedimientos, methods, procedimientoFk]);

    useEffect(() => {
        const requireOther = indicacionesSeleccionadas.some((id) => {
            const indicacion = catalogos.indicacionesIrradiacion.find((item) => item.id === id);
            return normalizeProcesamientoText(indicacion?.descripcion).includes('OTRO');
        });
        methods.setValue('otraIndicacionRequerida', requireOther);
        if (!requireOther) methods.setValue('otraIndicacion', '');
    }, [catalogos.indicacionesIrradiacion, indicacionesSeleccionadas, methods]);

    const toggleIndicacion = (id: number, checked: boolean) => {
        const next = checked
            ? [...indicacionesSeleccionadas, id]
            : indicacionesSeleccionadas.filter((item) => item !== id);
        methods.setValue('indicacionesIrradiacionFks', next, { shouldValidate: true });
        if (next.length) methods.clearErrors('indicacionesIrradiacionFks');
        else void methods.trigger('indicacionesIrradiacionFks');
    };

    const submit = (data: _SolicitudProcesamientoEspecializadoSchema) => {
        if (!solicitud) return;
        const request: _SolicitudProcesamientoCreateRequest = {
            solicitudProcesamientoEspecializadoId: activeHeader?.solicitudProcesamientoEspecializadoId,
            solicitudFk: solicitud.solicitudId,
            procedimientoFk: selectedNumber(data.procedimientoFk),
            fechaHoraSolicitud: optionalText(data.fechaHoraSolicitud),
            observaciones: data.observaciones.trim(),
            medicoValidaBancoFk: optionalNumber(data.medicoValidaBancoFk),
            lavado: null,
            reconstituido: null,
            irradiacion: null,
        };

        if (data.tipo === 'lavado') {
            request.lavado = {
                motivoSolicitud: data.lavadoMotivoSolicitud.trim(),
                fragmentacionFk: selectedNumber(data.lavadoFragmentacionFk),
                numeroLavados: Number(data.numeroLavados),
                lavadoFinalInvertido: data.lavadoFinalInvertido,
            };
        }

        if (data.tipo === 'reconstituido') {
            request.reconstituido = {
                motivoSolicitud: data.reconstituidoMotivoSolicitud.trim(),
                horaEntregaFraccionamiento: data.horaEntregaFraccionamiento
                    ? `${data.horaEntregaFraccionamiento}:00`
                    : null,
                grupoSanguineoMadreFk: optionalNumber(data.grupoSanguineoMadreFk),
                grupoRhMadreFk: optionalNumber(data.grupoRhMadreFk),
                grupoSanguineoHijoFk: optionalNumber(data.grupoSanguineoHijoFk),
                grupoRhHijoFk: optionalNumber(data.grupoRhHijoFk),
                paqueteFragmentacionFk: selectedNumber(data.paqueteFragmentacionFk),
                plasmaFragmentacionFk: selectedNumber(data.plasmaFragmentacionFk),
            };
        }

        if (data.tipo === 'irradiacion') {
            request.irradiacion = {
                fragmentacionFk: selectedNumber(data.irradiacionFragmentacionFk),
                componenteFk: selectedNumber(data.componenteFk),
                fechaHoraEntregaIrradiacion: optionalText(data.fechaHoraEntregaIrradiacion),
                usuarioRecibeIrradiacionFk: optionalNumber(data.usuarioRecibeIrradiacionFk),
                otraIndicacion: data.otraIndicacionRequerida ? data.otraIndicacion.trim() : null,
                indicacionesIrradiacionFks: data.indicacionesIrradiacionFks,
            };
        }

        onSubmit(request);
    };

    const closeFlowModal = () => setFlowAction(null);

    const confirmFlowAction = () => {
        if (!activeHeader) return;
        const base = {
            id: activeHeader.solicitudProcesamientoEspecializadoId,
            solicitudId: activeHeader.solicitudFk,
        };

        if (flowAction === 'validar') {
            if (!medicoValidaBancoFk) return;
            onValidar({ ...base, medicoValidaBancoFk });
        }
        if (flowAction === 'rechazar') {
            onRechazar({ ...base, observaciones: rechazoObservaciones.trim() });
        }
        if (flowAction === 'iniciar') {
            onIniciarProceso(base);
        }
        if (flowAction === 'procesar') {
            onProcesar({
                ...base,
                lavadoFragmentacionResultadoFk: numberOrNull(
                    procesarResult.lavadoFragmentacionResultadoFk,
                ),
                reconstituidoSangreReconstituidaFk: numberOrNull(
                    procesarResult.reconstituidoSangreReconstituidaFk,
                ),
                irradiacionFragmentacionResultadoFk: numberOrNull(
                    procesarResult.irradiacionFragmentacionResultadoFk,
                ),
            });
        }
        closeFlowModal();
    };

    return (
        <>
            <Modal isOpen={isOpen} onClose={onClose} sizeWidthModal={1200}>
                <Text
                    text="Solicitud de procesamiento especializado FBS-30"
                    custom
                    className="text-center text-2xl font-semibold text-base-700"
                />
                <Divider className="mt-2 mb-2" />
                <Form methods={methods} onSubmit={submit} className="gap-4">
                    <div className="grid gap-2">
                        <div className="flex items-center justify-between gap-2">
                            <Text
                                text="Solicitudes FBS-30"
                                custom
                                className="text-xl font-semibold text-base-700"
                            />
                            <Button
                                disabled={saving}
                                svgName="add"
                                text="Agregar FBS-30"
                                type="button"
                                typeButton="base"
                                onClick={() => setSelectedHeaderId(null)}
                            />
                        </div>
                        <div className="overflow-auto rounded-sm border border-base-200">
                            <table className="w-full min-w-[920px] text-left text-xs">
                                <thead className="bg-base-50">
                                    <tr>
                                        <th className="p-2">Clave</th>
                                        <th className="p-2">Fecha/hora solicitud</th>
                                        <th className="p-2">Estatus</th>
                                        <th className="p-2">Procesamientos</th>
                                        <th className="p-2">Médico valida banco</th>
                                        <th className="p-2">Fecha/hora validación</th>
                                        <th className="p-2">Acciones</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {loading ? (
                                        <tr>
                                            <td className="p-4 text-center text-base-700" colSpan={7}>
                                                Cargando...
                                            </td>
                                        </tr>
                                    ) : list.length ? (
                                        list.map((row) => {
                                            const rowProcesamientos = getDetalleRows(row)
                                                .map((item) => item.procesamiento)
                                                .join(', ');
                                            const rowMedico =
                                                medicoOptions.find(
                                                    (item) => item.value == row.medicoValidaBancoFk,
                                                )?.label ??
                                                row.medicoValidaBancoFk ??
                                                '';
                                            const selected =
                                                row.solicitudProcesamientoEspecializadoId ===
                                                selectedHeaderId;

                                            return (
                                                <tr
                                                    className={`border-t border-base-200 ${selected ? 'bg-base-50' : ''}`}
                                                    key={row.solicitudProcesamientoEspecializadoId}>
                                                    <td className="p-2">{row.clave}</td>
                                                    <td className="p-2">
                                                        {formatDateTime(row.fechaHoraSolicitud)}
                                                    </td>
                                                    <td className="p-2">{row.estatus}</td>
                                                    <td className="p-2">{rowProcesamientos}</td>
                                                    <td className="p-2">{rowMedico}</td>
                                                    <td className="p-2">
                                                        {formatDateTime(row.fechaHoraValidacion)}
                                                    </td>
                                                    <td className="p-2">
                                                        <Button
                                                            disabled={saving}
                                                            svgName="pencil"
                                                            text="Editar"
                                                            type="button"
                                                            typeButton="base"
                                                            onClick={() =>
                                                                setSelectedHeaderId(
                                                                    row.solicitudProcesamientoEspecializadoId,
                                                                )
                                                            }
                                                        />
                                                    </td>
                                                </tr>
                                            );
                                        })
                                    ) : (
                                        <tr>
                                            <td className="p-4 text-center text-base-700" colSpan={7}>
                                                No hay solicitudes FBS-30 registradas.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <SolicitudResumen
                        activeHeader={activeHeader}
                        loading={loading}
                        medicoValidaBanco={medicoValidaBanco}
                        procedimientoOptions={procedimientoOptions}
                        solicitud={solicitud}
                        unidadMedica={unidadMedica}
                    />

                    {tipo === 'lavado' && (
                        <LavadoFields fragmentacionOptions={fragmentacionOptions} />
                    )}
                    {tipo === 'reconstituido' && (
                        <ReconstituidoFields
                            grupoRhOptions={grupoRhOptions}
                            grupoSanguineoOptions={grupoSanguineoOptions}
                            paqueteOptions={paqueteOptions}
                            plasmaOptions={plasmaOptions}
                        />
                    )}
                    {tipo === 'irradiacion' && (
                        <IrradiacionFields
                            componenteOptions={componenteOptions}
                            errorMessage={String(
                                methods.formState.errors.indicacionesIrradiacionFks?.message ?? '',
                            )}
                            fragmentacionOptions={fragmentacionOptions}
                            indicacionesAbsolutas={indicacionesAbsolutas}
                            indicacionesRelativas={indicacionesRelativas}
                            indicacionesSeleccionadas={indicacionesSeleccionadas}
                            showOtraIndicacion={showOtraIndicacion}
                            toggleIndicacion={toggleIndicacion}
                        />
                    )}

                    <ProcesamientosTable
                        canCapture={canCapture}
                        loading={loading}
                        rows={detalleRows}
                        saving={saving}
                        setDeleteTarget={setDeleteTarget}
                    />

                    <div className="sticky bottom-0 flex flex-wrap justify-end gap-2 border-t border-base-200 bg-white pt-3">
                        <Button
                            disabled={!canValidar || saving}
                            svgName="check2_all"
                            text="Validar"
                            type="button"
                            typeButton="base"
                            onClick={() => setFlowAction('validar')}
                        />
                        <Button
                            disabled={!canRechazar || saving}
                            svgName="ban"
                            text="Rechazar"
                            type="button"
                            typeButton="base"
                            onClick={() => setFlowAction('rechazar')}
                        />
                        <Button
                            disabled={!canIniciar || saving}
                            svgName="arrow_90deg_right"
                            text="Iniciar proceso"
                            type="button"
                            typeButton="base"
                            onClick={() => setFlowAction('iniciar')}
                        />
                        <Button
                            disabled={!canProcesar || saving}
                            svgName="wrench"
                            text="Procesar"
                            type="button"
                            typeButton="base"
                            onClick={() => setFlowAction('procesar')}
                        />
                        <Button svgName="x" text="Cerrar" typeButton="base" onClick={onClose} />
                        <Button
                            disabled={saving || !canCapture}
                            svgName="check"
                            text={saving ? 'Guardando...' : 'Guardar'}
                            type="submit"
                            typeButton="base"
                        />
                    </div>
                </Form>
            </Modal>

            <DeleteDetalleModal
                deleteTarget={deleteTarget}
                saving={saving}
                setDeleteTarget={setDeleteTarget}
                onConfirm={(target) => {
                    onDeleteDetalle(target);
                    setDeleteTarget(null);
                }}
            />
            <FlowActionModal
                activeHeader={activeHeader}
                flowAction={flowAction}
                medicoOptions={medicoOptions}
                medicoValidaBancoFk={medicoValidaBancoFk}
                procesarResult={procesarResult}
                rechazoObservaciones={rechazoObservaciones}
                saving={saving}
                setMedicoValidaBancoFk={setMedicoValidaBancoFk}
                setProcesarResult={setProcesarResult}
                setRechazoObservaciones={setRechazoObservaciones}
                onClose={closeFlowModal}
                onConfirm={confirmFlowAction}
            />
        </>
    );
};
