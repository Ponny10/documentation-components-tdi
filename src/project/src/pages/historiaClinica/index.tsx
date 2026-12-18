import { useEffect, useState } from 'react';

import { useDispatch, useSelector } from 'react-redux';
import { useForm, FormProvider } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { actions } from 'store/slices';
import { DataPredonador } from './DataPredonador';
import { Encuesta } from './encuesta';
import { InspeccionFisica } from 'pages/historiaClinica/inspeccionFisica';
import { TabsHistoriaClinica } from 'pages/historiaClinica/encuestaEstatica';
import { useMemo } from 'react';
import { createMedicionesSchema } from 'pages/historiaClinica/encuestaEstatica/mediciones/mediciones.schema';
import type { _MedidaFkToRespuestaId } from 'pages/historiaClinica/encuestaEstatica/mediciones/mediciones.schema';
import type { _MedicionesFormValues } from 'pages/historiaClinica/encuestaEstatica/mediciones/mediciones.schema';
import { useTabParams } from 'src/utils/hooks/useTabParams';
import Button from 'components/Button';
import type { _HistoriaClinicaParams } from 'models/historiaClinica';
import type { RootState } from 'store/index';
import ModalFirmas from 'src/shared/general/ModalFirmas';
import { ModalAuthenticateConfirmAction } from 'pages/laboratorio/ordenesMultiples/ModalAuthenticateConfirmAction';
import useCloseOnFinish from 'src/utils/hooks/useCloseOnFinish';
import ModalConfirmAction from 'src/shared/general/ModalConfirmAction';

const HistoriaClinica = () => {
    const params = useTabParams<_HistoriaClinicaParams>('inicio/historiaClinica');
    const readOnly = Boolean(params?.readOnly);

    const dispatch = useDispatch();
    const [isModalFirmasOpen, setIsModalFirmasOpen] = useState(false);
    const [isAutorizarModalOpen, setIsAutorizarModalOpen] = useState(false);
    const { firmas, hasFirmaDonador, hasFirmaMedico, localFirmas, firmasLoading, firmasError } =
        useSelector((state: RootState) => state.firmas);
    const { mediciones, encuesta, loading, showImprimirReporte } = useSelector(
        (state: RootState) => state.historiaClinica,
    );

    const isValidada = Boolean(encuesta.usuarioValidoFk);
    const bloquearDatos = readOnly || isValidada;

    const medidaFkMap = useMemo<_MedidaFkToRespuestaId>(() => {
        return mediciones.medidaRespuestas.reduce<_MedidaFkToRespuestaId>((acc, m) => {
            acc[m.medidasFk] = String(m.medidasRespuestasId);
            return acc;
        }, {});
    }, [mediciones.medidaRespuestas]);

    const schema = useMemo(() => createMedicionesSchema(medidaFkMap), [medidaFkMap]);

    const formMethods = useForm<_MedicionesFormValues>({
        resolver: zodResolver(schema),
        mode: 'onChange',
    });

    useCloseOnFinish(loading.autorizar, () => setIsAutorizarModalOpen(false));

    useEffect(() => {
        return () => {
            dispatch(actions.historiaClinica.resetHistoriaClinica());
            dispatch(actions.firmas.resetFirmas());
        };
    }, [dispatch]);

    const handleGuardar = formMethods.handleSubmit(() => {
        dispatch(actions.historiaClinica.guardarHistoriaClinica(params!.ingresoId));
    });

    const handleAutorizar = (password: string) => {
        dispatch(
            actions.historiaClinica.autorizarHistoriaClinica({
                id: params?.ingresoId ?? 0,
                password: password,
            }),
        );
    };

    return (
        <FormProvider {...formMethods}>
            <div className="flex flex-col h-full relative bg-white">
                <DataPredonador className="mb-4" params={params!} />
                <div className="flex flex-col overflow-y-auto mb-2">
                    <div className="flex flex-1 flex-row mb-2">
                        <TabsHistoriaClinica
                            ingresoId={params!.ingresoId}
                            disabled={bloquearDatos}
                        />
                        <fieldset className="contents" disabled={bloquearDatos}>
                            <InspeccionFisica ingresoId={params?.ingresoId ?? 0} />
                        </fieldset>
                    </div>
                    <fieldset className="contents" disabled={bloquearDatos}>
                        <Encuesta />
                    </fieldset>
                </div>
                <div className="flex justify-end p-2 gap-2">
                    <Button
                        text="Salir"
                        svgName="x"
                        svgPosition="left"
                        svgSize={20}
                        typeButton="tertiary"
                        onClick={() =>
                            dispatch(actions.dashboard.tabs.closeTab('inicio/historiaClinica'))
                        }
                    />
                    {!readOnly && (
                        <>
                            <Button
                                text="Firmas"
                                svgName="pencil"
                                svgPosition="left"
                                svgSize={20}
                                typeButton="secondary"
                                onClick={() => {
                                    dispatch(
                                        actions.firmas.getFirmas({
                                            ingresoFk: params!.ingresoId,
                                            tipo: 'historiaClinica',
                                        }),
                                    );
                                    setIsModalFirmasOpen(true);
                                }}
                            />
                            {!encuesta.usuarioValidoFk && (
                                <>
                                    <Button
                                        text="Guardar"
                                        svgName="floppy"
                                        svgPosition="left"
                                        svgSize={20}
                                        typeButton="secondary"
                                        onClick={handleGuardar}
                                        loading={loading.guardar}
                                    />
                                    <Button
                                        text="Autorizar"
                                        svgName="person_check"
                                        svgSize={20}
                                        typeButton="primary"
                                        onClick={() => setIsAutorizarModalOpen(true)}
                                        disabled={!hasFirmaDonador || !hasFirmaMedico}
                                        loading={loading.autorizar}
                                    />
                                </>
                            )}
                            {encuesta.usuarioValidoFk && (
                                <Button
                                    text="Visualizar reporte"
                                    svgName="person_check"
                                    svgSize={20}
                                    typeButton="primary"
                                    onClick={() =>
                                        dispatch(
                                            actions.historiaClinica.visualizarReporte(
                                                params!.ingresoId,
                                            ),
                                        )
                                    }
                                    disabled={!hasFirmaDonador || !hasFirmaMedico}
                                    loading={loading.visualizarReporte}
                                />
                            )}
                        </>
                    )}
                </div>
                <ModalFirmas
                    firmas={firmas}
                    hasFirmaDonador={hasFirmaDonador}
                    hasFirmaMedico={hasFirmaMedico}
                    localFirmas={localFirmas}
                    firmasLoading={firmasLoading}
                    firmasError={firmasError}
                    isOpen={isModalFirmasOpen}
                    onClose={() => {
                        setIsModalFirmasOpen(false);
                    }}
                    onSave={(firma) => dispatch(actions.firmas.setFirma(firma))}
                />
                <ModalAuthenticateConfirmAction
                    onClose={() => {
                        setIsAutorizarModalOpen(false);
                    }}
                    onConfirm={(password) => {
                        handleAutorizar(password);
                    }}
                    loading={loading.autorizar}
                    title="Autorizar historia clínica"
                    description="¿Estás seguro de que deseas autorizar la historia clínica?"
                    isOpen={isAutorizarModalOpen}
                />
                <ModalConfirmAction
                    isOpen={showImprimirReporte}
                    onClose={() => dispatch(actions.historiaClinica.setShowImprimirReporte(false))}
                    onConfirm={() =>
                        dispatch(actions.historiaClinica.imprimirReporte(params!.ingresoId))
                    }
                    title="Imprimir reporte"
                    description="La historia clínica fue autorizada. ¿Desea imprimir el reporte?"
                    confirmText="Imprimir"
                    cancelText="No imprimir"
                />
            </div>
        </FormProvider>
    );
};

export default HistoriaClinica;
