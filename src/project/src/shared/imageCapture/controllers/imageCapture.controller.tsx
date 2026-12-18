import { useRef, useState, useCallback } from 'react';

import { createCameraCaptureService } from '../services/imageCapture.service';
import type { _FormatImg, _ImageCaptureControllerParams } from 'models/components/camareCapture';

export const ImageCaptureController = ({
    format,
    frameRate,
    height,
    maxOutputWidth: _maxOutputWidth,
    onCapture,
    quality,
    width,
}: _ImageCaptureControllerParams) => {
    const [error, _setError] = useState<string | null>(null);
    const [isCapturing, setIsCapturing] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);
    const videoRef = useRef<HTMLVideoElement>(null);
    const streamRef = useRef<MediaStream | null>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const [capturedBlob, setCapturedBlob] = useState<Blob | null>(null);
    const [isCameraReady, setIsCameraReady] = useState(false);

    const { startCamera, stopCamera, optimizeImage, downloadImage, captureImage } =
        createCameraCaptureService({
            videoRef,
            width,
            height,
            frameRate,
            streamRef,
            previewUrl,
            setCapturedBlob,
            setIsCameraReady,
        });

    const handleStartCamera = () => {
        stopCamera();
        startCamera();
    };

    const handleCapture = useCallback(async () => {
        setIsCapturing(true);

        const result = await captureImage({
            videoRef,
            width,
            height,
            quality,
            format,
        });

        if (result) {
            const preview = URL.createObjectURL(result);

            setCapturedBlob(result);
            setPreviewUrl(preview);

            onCapture?.(result);

            setShowSuccess(true);

            setTimeout(() => setShowSuccess(false), 3000);
        }

        setIsCapturing(false);
    }, [videoRef, width, height, quality, format, onCapture, optimizeImage]);

    const handleDownloadImage = (format: _FormatImg) => {
        downloadImage(format);
    };

    return {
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
    };
};
