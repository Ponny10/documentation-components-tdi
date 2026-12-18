import { ImageCaptureActions } from './imageCaptureActions';
import { ImageCaptureController } from './controllers/imageCapture.controller';
import { useDispatch } from 'react-redux';
import { actions } from 'store/slices';
import Button from 'components/Button';
import { Image } from 'components/Image';
import { Text } from 'components/Text';
import type { _ImageCaptureProps } from 'models/components/camareCapture';
import { Video } from 'components/Video';

export default ({
    width = 1280,
    height = 720,
    frameRate = 30,
    maxOutputWidth = 800,
    quality = 0.7,
    format = 'jpeg',
    className = '',
    onCapture,
    onConfirm,
    preview = true,
}: _ImageCaptureProps) => {
    const dispatch = useDispatch();

    const {
        videoRef,
        previewUrl,
        isCapturing,
        showSuccess,
        handleCapture,
        handleDownloadImage,
        handleStartCamera,
        error,
        capturedBlob,
        isCameraReady,
    } = ImageCaptureController({
        width,
        height,
        frameRate,
        maxOutputWidth,
        quality,
        format,
        onCapture,
    });

    const handleClick = () => {
        if (!capturedBlob) return;

        const reader = new FileReader();

        reader.onloadend = () => {
            dispatch(
                actions.dashboard.ingreso.donadorBlobIngreso.setFotoDonador(
                    reader.result as string,
                ),
            );
        };

        reader.readAsDataURL(capturedBlob);

        onConfirm?.();
    };

    return (
        <div className={` p-2 ${className}`}>
            <div className="text-center mb-4">
                <Text
                    type="h4"
                    className="text-2xl font-bold text-gray-800 "
                    text="Captura de Cámara"
                />
                <Text
                    type="p"
                    className="text-gray-600"
                    text="Toma una foto con tu cámara y visualiza la vista previa."
                />
            </div>

            <div className="text-center min-h-7">
                {showSuccess && <Text text="¡Foto capturada exitosamente!" />}
            </div>

            <div className="w-full grid grid-cols-2 gap-4">
                <div className="relative">
                    {error ? (
                        <Text className="text-red-700 font-medium" text={error} />
                    ) : (
                        <div className="overflow-hidden rounded-xl w-full bg-black aspect-video">
                            <Video videoRef={videoRef} aria-label="Vista previa de la cámara" />
                        </div>
                    )}
                    <Button
                        onClick={handleStartCamera}
                        className="text-center w-full"
                        text="ACTIVAR CAMARA"
                    />
                    <ImageCaptureActions
                        isCapturing={isCapturing}
                        isCameraReady={isCameraReady}
                        onCapture={handleCapture}
                    />
                </div>
                <div>
                    <div className="">
                        <div className="overflow-hidden rounded-xl border border-gray-300 aspect-video flex items-center justify-center">
                            {previewUrl && preview ? (
                                <Image src={previewUrl} className="w-full h-full" />
                            ) : (
                                <div className="text-center">
                                    <Text text="La vista previa aparecerá aquí" />
                                    <Text type="span" text="Captura una foto para verla aquí" />
                                </div>
                            )}
                        </div>
                        {previewUrl && (
                            <Button
                                onClick={() => handleDownloadImage(format)}
                                text="Descargar Imagen"
                                className="w-full"
                            />
                        )}
                    </div>
                </div>
            </div>

            {/* Info */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <Text className="font-bold" type="p" text={`${width}x${height}`} />
                    <Text type="span" text="Resolución" />
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <Text className="font-bold" type="p" text={String(frameRate)} />
                    <Text type="span" text="FPS" />
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <Text className="font-bold" type="p" text={`${Math.round(quality * 100)}%`} />
                    <Text type="span" text="Calidad" />
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <Text className="text-2xl font-bold uppercase" text={format} />
                    <Text type="span" text="Formato" />
                </div>
            </div>
            <div className="w-full flex justify-end">
                <Button onClick={handleClick}>Aceptar nueva foto</Button>
            </div>
        </div>
    );
};
