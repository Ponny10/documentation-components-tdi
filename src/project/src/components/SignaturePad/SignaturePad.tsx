import { useEffect, useRef } from 'react';

import SignaturePadLib from 'signature_pad';

import Button from '../Button';

export interface SignaturePadProps {
    width?: number;
    height?: number;
    disabled?: boolean;
    initialValue?: string | null;
    onSave?: (blob: Blob, base64: string) => void;
}

import './SignaturePad.css';

export default function SignaturePad({
    disabled = false,
    initialValue,
    onSave,
}: SignaturePadProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const signatureRef = useRef<SignaturePadLib | null>(null);

    useEffect(() => {
        const canvas = canvasRef.current;

        if (!canvas) return;

        const signature = new SignaturePadLib(canvas, {
            penColor: 'black',
            minWidth: 1,
            maxWidth: 2.5,
        });
        signatureRef.current = signature;

        const resizeCanvas = () => {
            const ratio = Math.max(window.devicePixelRatio || 1, 1);
            const canvasWidth = Math.round(canvas.clientWidth * ratio);
            const canvasHeight = Math.round(canvas.clientHeight * ratio);

            if (
                !canvasWidth ||
                !canvasHeight ||
                (canvas.width === canvasWidth && canvas.height === canvasHeight)
            ) {
                return;
            }

            canvas.width = canvasWidth;
            canvas.height = canvasHeight;
            canvas.getContext('2d')?.scale(ratio, ratio);
            signature.redraw();
        };

        const resizeObserver = new ResizeObserver(resizeCanvas);
        const animationFrame = requestAnimationFrame(resizeCanvas);

        resizeObserver.observe(canvas);
        window.addEventListener('resize', resizeCanvas);

        return () => {
            cancelAnimationFrame(animationFrame);
            resizeObserver.disconnect();
            window.removeEventListener('resize', resizeCanvas);
            signature.off();
            signatureRef.current = null;
        };
    }, [initialValue]);

    const clear = () => {
        signatureRef.current?.clear();
    };

    const save = async () => {
        const signature = signatureRef.current;

        if (!signature || (!initialValue && signature.isEmpty())) {
            alert('Debe capturar una firma.');
            return;
        }

        const canvas = canvasRef.current!;
        const outputCanvas = document.createElement('canvas');
        const outputContext = outputCanvas.getContext('2d');

        if (!outputContext) return;

        outputCanvas.width = canvas.width;
        outputCanvas.height = canvas.height;

        //! Esto se puso debido a que la version actual de Crystal Reports no maneja png y al cambiar a jpg el fondo transparente se vuelve negro
        outputContext.fillStyle = '#ffffff';
        outputContext.fillRect(0, 0, outputCanvas.width, outputCanvas.height);

        if (initialValue) {
            const image = await new Promise<HTMLImageElement>((resolve, reject) => {
                const storedSignature = new Image();

                storedSignature.onload = () => resolve(storedSignature);
                storedSignature.onerror = reject;
                storedSignature.src = initialValue;
            });

            outputContext.drawImage(image, 0, 0, outputCanvas.width, outputCanvas.height);
        }

        outputContext.drawImage(canvas, 0, 0);

        const base64 = outputCanvas.toDataURL('image/jpg');
        const blob = await new Promise<Blob | null>((resolve) =>
            outputCanvas.toBlob(resolve, 'image/jpg'),
        );

        if (blob) onSave?.(blob, base64);
    };

    return (
        <div className="flex h-full min-h-0 w-full flex-col gap-2">
            <div className="relative min-h-32 flex-1 overflow-hidden rounded-lg border border-base-200 bg-white">
                {initialValue && (
                    <img
                        src={initialValue}
                        alt="Firma almacenada"
                        className="pointer-events-none absolute inset-0 h-full w-full object-fill"
                    />
                )}
                <canvas ref={canvasRef} className="relative z-10 block h-full w-full touch-none" />
            </div>

            {!disabled && (
                <div className="flex justify-center gap-2">
                    <Button
                        text="Limpiar"
                        typeButton="custom"
                        className="text-base-700 outline-2 bg-base-50 cursor-pointer hover:bg-base-300"
                        onClick={clear}
                    />

                    <Button
                        text="Guardar"
                        typeButton="custom"
                        className="text-base-700 outline-2 bg-base-50 cursor-pointer hover:bg-base-300"
                        onClick={save}
                    />
                </div>
            )}
        </div>
    );
}
