import { useEffect, useRef, useState } from 'react';
import { BrowserQRCodeReader } from '@zxing/browser';

import Button from 'components/Button';
import { Input } from 'components/Input';
import Modal from 'components/Modal';
import { requestApi } from 'utils/requestAPI';

type CitaQrInformacion = {
    nombreCompleto?: string | null;
    curp?: string | null;
    tipoDonante?: string | null;
    edad?: number | null;
    direccion?: string | null;
    fechaCita?: string | null;
    folioCita?: string | null;
};

type CitaQrModalProps = {
    isOpen: boolean;
    onClose: () => void;
    onNotify: (message: string, type?: 'success' | 'error' | 'warning') => void;
};

const emptyValue = 'Sin registro';

function formatDate(value?: string | null) {
    if (!value) return emptyValue;

    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return value;

    return new Intl.DateTimeFormat('es-MX', {
        dateStyle: 'long',
        timeStyle: 'short',
    }).format(date);
}

export default function CitaQrModal({ isOpen, onClose, onNotify }: CitaQrModalProps) {
    const [url, setUrl] = useState('');
    const [information, setInformation] = useState<CitaQrInformacion | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [isCameraActive, setIsCameraActive] = useState(false);
    const [cameraError, setCameraError] = useState('');
    const videoRef = useRef<HTMLVideoElement>(null);
    const scannerControlsRef = useRef<{ stop: () => void } | null>(null);

    useEffect(() => {
        if (isOpen) return;

        setUrl('');
        setInformation(null);
        setIsLoading(false);
        setIsCameraActive(false);
        setCameraError('');
    }, [isOpen]);

    useEffect(() => {
        if (!isOpen || !isCameraActive) return;

        if (!navigator.mediaDevices?.getUserMedia) {
            setCameraError('La cámara no está disponible en este navegador o dispositivo.');
            setIsCameraActive(false);
            return;
        }

        const videoElement = videoRef.current;
        if (!videoElement) return;

        let isDisposed = false;
        const codeReader = new BrowserQRCodeReader(undefined, {
            delayBetweenScanAttempts: 250,
            delayBetweenScanSuccess: 500,
        });

        const startCamera = async () => {
            if (!window.isSecureContext) {
                setCameraError(
                    'La cámara requiere una conexión segura HTTPS o ejecutar el sistema desde localhost.',
                );
                setIsCameraActive(false);
                return;
            }

            try {
                const controls = await codeReader.decodeFromConstraints(
                    {
                        video: {
                            facingMode: { ideal: 'environment' },
                            width: { ideal: 1280 },
                            height: { ideal: 720 },
                        },
                        audio: false,
                    },
                    videoElement,
                    (result) => {
                        if (!result || isDisposed) return;

                        const detectedUrl = result.getText().trim();
                        if (!detectedUrl) return;

                        setUrl(detectedUrl);
                        setCameraError('');
                        setIsCameraActive(false);
                    },
                );

                if (isDisposed) controls.stop();
                else scannerControlsRef.current = controls;
            } catch (error) {
                if (isDisposed) return;

                const errorName = error instanceof DOMException ? error.name : '';
                const message =
                    errorName === 'NotAllowedError' || errorName === 'SecurityError'
                        ? 'El permiso de la cámara fue rechazado. Habilítelo en la configuración del navegador e intente nuevamente.'
                        : errorName === 'NotFoundError' || errorName === 'OverconstrainedError'
                          ? 'No se encontró una cámara disponible en este dispositivo.'
                          : errorName === 'NotReadableError'
                            ? 'La cámara está siendo utilizada por otra aplicación o pestaña.'
                            : 'No fue posible acceder a la cámara. Verifique el permiso del navegador e intente nuevamente.';

                setCameraError(message);
                setIsCameraActive(false);
            }
        };

        void startCamera();

        return () => {
            isDisposed = true;
            scannerControlsRef.current?.stop();
            scannerControlsRef.current = null;

            const stream = videoElement.srcObject;
            if (stream instanceof MediaStream) {
                stream.getTracks().forEach((track) => track.stop());
            }
            videoElement.srcObject = null;
        };
    }, [isCameraActive, isOpen]);

    const consultQr = async () => {
        const trimmedUrl = url.trim();
        if (!trimmedUrl) {
            onNotify('Ingrese la URL de la cita con QR.', 'warning');
            return;
        }

        setIsLoading(true);
        try {
            const response: _ResponseApi<CitaQrInformacion> = await requestApi<CitaQrInformacion>({
                method: 'POST',
                target: 'api/Cita/InformacionQr',
                data: { url: trimmedUrl },
                textLoading: 'Consultando informacion de la cita...',
            });

            if (response.success) {
                return setInformation(response.data);
            }

            setInformation(null);
            onNotify(
                response.errors[0]?.message ??
                    'No fue posible consultar la informacion de la cita con QR.',
                'error',
            );
            return;
        } catch {
            setInformation(null);
            onNotify('No fue posible consultar la informacion de la cita con QR.', 'error');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} sizeWidthModal={960} sizeHeightModal={650}>
            <div className="flex min-h-0 flex-1 flex-col gap-5 p-2 sm:p-4">
                <div className="border-b border-base-100 pb-4 text-center">
                    <h2 className="text-2xl font-semibold text-base-700">Agregar cita con QR</h2>
                    <p className="mt-1 text-sm text-base-500">
                        Consulte los datos contenidos en la URL oficial de la cita.
                    </p>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
                    <div className="min-w-0 flex-1">
                        <Input
                            label="URL de la cita"
                            value={url}
                            placeholder="https://bancodesangre.imss.gob.mx/apopsbs-publico/InformacionQr/..."
                            onChange={(event) => setUrl(event.target.value)}
                            onKeyDown={(event) => {
                                if (event.key === 'Enter') void consultQr();
                            }}
                        />
                    </div>
                    <Button
                        text={isCameraActive ? 'Detener camara' : 'Leer QR con camara'}
                        typeButton={isCameraActive ? 'outline' : 'base'}
                        disabled={isLoading}
                        onClick={() => {
                            setCameraError('');
                            setIsCameraActive((current) => !current);
                        }}
                    />
                    <Button
                        text={isLoading ? 'Consultando...' : 'Consultar'}
                        typeButton="base"
                        disabled={isLoading}
                        onClick={() => void consultQr()}
                    />
                </div>

                {cameraError && (
                    <div
                        className="rounded-sm border border-yellow-300 bg-yellow-50 px-4 py-3 text-sm text-yellow-800"
                        role="alert">
                        {cameraError}
                    </div>
                )}

                {isCameraActive && (
                    <div className="relative mx-auto w-full max-w-xl overflow-hidden rounded-sm border border-base-200 bg-black shadow-sm">
                        <video
                            ref={videoRef}
                            className="aspect-video w-full object-cover"
                            autoPlay
                            muted
                            playsInline
                            aria-label="Vista previa de la camara para leer el codigo QR"
                        />
                        <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/10">
                            <div className="h-44 w-44 rounded-md border-2 border-white shadow-[0_0_0_999px_rgba(0,0,0,0.28)] sm:h-52 sm:w-52" />
                        </div>
                        <p className="absolute inset-x-0 bottom-0 bg-black/65 px-3 py-2 text-center text-sm text-white">
                            Coloque el codigo QR dentro del recuadro.
                        </p>
                    </div>
                )}

                {information ? (
                    <div className="grid grid-cols-1 gap-4 overflow-y-auto rounded-sm border border-base-100 bg-base-50/30 p-4 md:grid-cols-2 lg:grid-cols-3">
                        <Input
                            label="Nombre completo"
                            value={information.nombreCompleto ?? emptyValue}
                            disabled
                        />
                        <Input label="CURP" value={information.curp ?? emptyValue} disabled />
                        <Input
                            label="Tipo de donante"
                            value={information.tipoDonante ?? emptyValue}
                            disabled
                        />
                        <Input
                            label="Edad"
                            value={information.edad?.toString() ?? emptyValue}
                            disabled
                        />
                        <Input
                            label="Fecha de cita"
                            value={formatDate(information.fechaCita)}
                            disabled
                        />
                        <Input
                            label="Folio de cita"
                            value={information.folioCita ?? emptyValue}
                            disabled
                        />
                        <label className="flex flex-col gap-1 text-xs font-semibold text-base-700 md:col-span-2 lg:col-span-3">
                            Direccion
                            <textarea
                                className="min-h-24 w-full resize-none rounded-sm border border-gray-300 bg-gray-100 px-3 py-2 font-normal shadow-xs"
                                value={information.direccion ?? emptyValue}
                                disabled
                            />
                        </label>
                    </div>
                ) : (
                    <div className="flex min-h-52 flex-1 items-center justify-center rounded-sm border border-dashed border-base-200 text-center text-base-500">
                        Ingrese una URL oficial y seleccione Consultar para visualizar la cita.
                    </div>
                )}

                <div className="mt-auto flex justify-end border-t border-base-100 pt-4">
                    <Button text="Cerrar" typeButton="outline" onClick={onClose} />
                </div>
            </div>
        </Modal>
    );
}
