import { useState } from 'react';

import Button from 'components/Button';
import { Divider } from 'components/Divider';
import Modal from 'components/Modal';
import SignaturePad from 'components/SignaturePad/SignaturePad';
import { Svg } from 'components/Svg';
import { Text } from 'components/Text';
import type { _ModalFirmasProps, _TipoFirmaIngreso } from 'models/general/firmas';

const firmaLabels: Record<_TipoFirmaIngreso, string> = {
    donador: 'Donador',
    medico: 'Médico',
};

const ModalFirmas = ({
    firmas,
    hasFirmaDonador,
    hasFirmaMedico,
    localFirmas,
    firmasLoading,
    firmasError,
    isOpen,
    onClose,
    onSave,
}: _ModalFirmasProps) => {
    const [tipoActivo, setTipoActivo] = useState<_TipoFirmaIngreso>('donador');
    const firmaExistente = tipoActivo === 'donador' ? hasFirmaDonador : hasFirmaMedico;

    const saveSignature = (_archivo: Blob, base64: string) => {
        onSave({ tipo: tipoActivo, archivoBase64: base64 });

        if (tipoActivo === 'donador') {
            setTipoActivo('medico');
        }
    };

    const firmaObjectActiva = firmas.find((f) =>
        tipoActivo === 'donador' ? f.firmadoPorDonador : f.firmadoPorMedico,
    );

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            styleModal={{
                width: 'min(900px, 90vw)',
                height: 'min(650px, 85vh)',
            }}>
            <Text
                className="text-center text-xl font-medium text-base-700"
                custom
                text="Ingresar firma"
            />
            <Divider className="mb-3 mt-3" />

            <div className="flex min-h-0 flex-1 flex-col gap-3">
                <div className="grid grid-cols-2 gap-2 rounded-lg bg-base-50 p-1">
                    {(Object.keys(firmaLabels) as _TipoFirmaIngreso[]).map((tipo) => {
                        const hasFirma = tipo === 'donador' ? hasFirmaDonador : hasFirmaMedico;

                        return (
                            <Button
                                key={tipo}
                                typeButton="custom"
                                className={`gap-2 ${tipoActivo === tipo
                                        ? 'bg-white text-base-700 shadow-sm'
                                        : 'text-base-500 hover:bg-white/70'
                                    }`}
                                onClick={() => setTipoActivo(tipo)}>
                                <span>{firmaLabels[tipo]}</span>
                                {(localFirmas[tipo] || hasFirma) && (
                                    <Svg
                                        name="check2_all"
                                        size={15}
                                        clickable={false}
                                        className="text-success"
                                    />
                                )}
                            </Button>
                        );
                    })}
                </div>

                <div className="flex items-center justify-between gap-3">
                    <div>
                        <p className="text-sm font-semibold text-base-700">
                            Firma de {firmaLabels[tipoActivo].toLowerCase()}
                        </p>
                        {!firmaExistente && (
                            <p className="text-xs text-base-500">
                                Dibuje dentro del recuadro y presione Guardar.
                            </p>
                        )}
                    </div>
                    {localFirmas[tipoActivo] && !firmaExistente && (
                        <Button
                            text="Eliminar firma"
                            typeButton="custom"
                            className="text-error hover:bg-error/10"
                            onClick={() => onSave({ tipo: tipoActivo, archivoBase64: null })}
                        />
                    )}
                </div>

                <div className="flex min-h-0 flex-1 rounded-lg bg-base-50 p-2">
                    {firmasLoading ? (
                        <div className="flex flex-1 items-center justify-center text-sm text-base-500">
                            Validando firmas existentes...
                        </div>
                    ) : firmasError ? (
                        <div className="flex flex-1 items-center justify-center text-sm text-error">
                            {firmasError}
                        </div>
                    ) : firmaExistente ? (
                        <div className="flex flex-1 items-center justify-center">
                            {firmaObjectActiva ? (
                                <img
                                    src={`data:${firmaObjectActiva.mimeType};base64,${firmaObjectActiva.firmadoBlob}`}
                                    alt={`Firma de ${firmaLabels[tipoActivo]}`}
                                    className="max-h-full max-w-full object-contain"
                                />
                            ) : (
                                <p className="text-center text-sm font-medium text-base-700">
                                    Ya existe firma de {firmaLabels[tipoActivo]}.
                                </p>
                            )}
                        </div>
                    ) : (
                        <SignaturePad
                            key={tipoActivo}
                            initialValue={localFirmas[tipoActivo] ?? undefined}
                            onSave={saveSignature}
                        />
                    )}
                </div>

                <div className="flex items-center justify-between gap-3 border-t border-base-200 pt-3">
                    <p className="text-xs text-base-500">
                        {Number(Boolean(localFirmas.donador || hasFirmaDonador)) +
                            Number(Boolean(localFirmas.medico || hasFirmaMedico))}{' '}
                        de 2 firmas registradas
                    </p>
                    <Button text="Listo" className="min-w-24" onClick={onClose} />
                </div>
            </div>
        </Modal>
    );
};

export default ModalFirmas;
