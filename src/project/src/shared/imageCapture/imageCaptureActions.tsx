import Button from 'components/Button';
import type { _ImageCaptureActionsProps } from 'models/components/camareCapture';

export const ImageCaptureActions = ({
    isCapturing,
    onCapture,
    isCameraReady,
}: _ImageCaptureActionsProps) => (
    <Button
        onClick={onCapture}
        text={isCapturing ? 'Capturando...' : 'Capturar Foto'}
        className={`w-full ${!isCameraReady ? 'pointer-events-none opacity-50' : ''}`}
    />
);
