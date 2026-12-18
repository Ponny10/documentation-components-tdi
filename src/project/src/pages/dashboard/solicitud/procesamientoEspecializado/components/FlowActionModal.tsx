import type { Dispatch, SetStateAction } from 'react';

import Button from 'components/Button';
import { Divider } from 'components/Divider';
import { Input } from 'components/Input';
import Modal from 'components/Modal';
import { SelectConBusqueda } from 'components/Select/SelectConBusqueda';
import { Text } from 'components/Text';
import { TextArea } from 'components/TextArea';
import type { _Option } from 'models/components/select';
import type { _SolicitudProcesamientoEspecializado } from 'models/dashboard/solicitudProcesamientoEspecializado';
import type { _ProcesamientoFlowAction } from '../helpers';

type _ProcesarResult = {
    irradiacionFragmentacionResultadoFk: string;
    lavadoFragmentacionResultadoFk: string;
    reconstituidoSangreReconstituidaFk: string;
};

type _Props = {
    activeHeader?: _SolicitudProcesamientoEspecializado;
    flowAction: _ProcesamientoFlowAction | null;
    medicoOptions: _Option[];
    medicoValidaBancoFk: number | null;
    onClose: () => void;
    onConfirm: () => void;
    procesarResult: _ProcesarResult;
    rechazoObservaciones: string;
    saving: boolean;
    setMedicoValidaBancoFk: (value: number | null) => void;
    setProcesarResult: Dispatch<SetStateAction<_ProcesarResult>>;
    setRechazoObservaciones: (value: string) => void;
};

const titles: Record<_ProcesamientoFlowAction, string> = {
    validar: 'Validar FBS-30',
    rechazar: 'Rechazar FBS-30',
    iniciar: 'Iniciar proceso FBS-30',
    procesar: 'Procesar FBS-30',
};

export const FlowActionModal = ({
    activeHeader,
    flowAction,
    medicoOptions,
    medicoValidaBancoFk,
    onClose,
    onConfirm,
    procesarResult,
    rechazoObservaciones,
    saving,
    setMedicoValidaBancoFk,
    setProcesarResult,
    setRechazoObservaciones,
}: _Props) => (
    <Modal isOpen={Boolean(flowAction)} onClose={onClose} sizeWidthModal={620}>
        <Text
            text={flowAction ? titles[flowAction] : 'FBS-30'}
            custom
            className="text-center text-2xl font-semibold text-base-700"
        />
        <Divider className="mt-2 mb-2" />
        <div className="flex flex-col gap-3">
            {flowAction === 'validar' && (
                <SelectConBusqueda
                    label="Médico valida banco"
                    name="medicoValidaBancoFk"
                    options={medicoOptions}
                    value={medicoValidaBancoFk ?? ''}
                    onChange={(value) => setMedicoValidaBancoFk(Number(value || 0))}
                />
            )}
            {flowAction === 'rechazar' && (
                <TextArea
                    label="Observaciones"
                    name="rechazoObservaciones"
                    value={rechazoObservaciones}
                    onChange={(event) => setRechazoObservaciones(event.target.value)}
                />
            )}
            {flowAction === 'iniciar' && (
                <Text
                    text="¿Desea iniciar el proceso especializado?"
                    custom
                    className="text-sm text-base-700"
                />
            )}
            {flowAction === 'procesar' && (
                <div className="grid grid-cols-1 gap-2">
                    <Text
                        text="Capture los IDs de resultado solo cuando aplique."
                        custom
                        className="text-sm text-base-700"
                    />
                    {activeHeader?.lavado && (
                        <Input
                            label="Resultado lavado"
                            name="lavadoFragmentacionResultadoFk"
                            type="number"
                            value={procesarResult.lavadoFragmentacionResultadoFk}
                            onChange={(event) =>
                                setProcesarResult((prev) => ({
                                    ...prev,
                                    lavadoFragmentacionResultadoFk: event.target.value,
                                }))
                            }
                        />
                    )}
                    {activeHeader?.reconstituido && (
                        <Input
                            label="Sangre reconstituida"
                            name="reconstituidoSangreReconstituidaFk"
                            type="number"
                            value={procesarResult.reconstituidoSangreReconstituidaFk}
                            onChange={(event) =>
                                setProcesarResult((prev) => ({
                                    ...prev,
                                    reconstituidoSangreReconstituidaFk: event.target.value,
                                }))
                            }
                        />
                    )}
                    {activeHeader?.irradiacion && (
                        <Input
                            label="Resultado irradiación"
                            name="irradiacionFragmentacionResultadoFk"
                            type="number"
                            value={procesarResult.irradiacionFragmentacionResultadoFk}
                            onChange={(event) =>
                                setProcesarResult((prev) => ({
                                    ...prev,
                                    irradiacionFragmentacionResultadoFk: event.target.value,
                                }))
                            }
                        />
                    )}
                </div>
            )}
            <div className="flex justify-end gap-2">
                <Button
                    svgName="x"
                    text="Cancelar"
                    type="button"
                    typeButton="base"
                    onClick={onClose}
                />
                <Button
                    disabled={saving || (flowAction === 'validar' && !medicoValidaBancoFk)}
                    svgName="check"
                    text={saving ? 'Procesando...' : 'Confirmar'}
                    type="button"
                    typeButton="base"
                    onClick={onConfirm}
                />
            </div>
        </div>
    </Modal>
);
