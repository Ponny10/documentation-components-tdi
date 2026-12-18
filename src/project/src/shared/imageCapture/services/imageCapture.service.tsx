import type { RefObject } from 'react';

import type { _CaptureImageProps, _FormatImg } from 'models/components/camareCapture';

export const createCameraCaptureService = ({
    frameRate,
    height,
    videoRef,
    width,
    streamRef,
    previewUrl,
    setCapturedBlob,
    setIsCameraReady,
}: {
    videoRef: RefObject<HTMLVideoElement | null>;
    width: number;
    height: number;
    frameRate: number;
    streamRef: RefObject<MediaStream | null>;
    previewUrl: string | null;
    setCapturedBlob: React.Dispatch<React.SetStateAction<Blob | null>>;
    setIsCameraReady: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
    const startCamera = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({
                video: { width, height, frameRate },
            });
            if (videoRef.current) {
                videoRef.current.srcObject = stream;

                videoRef.current.onloadedmetadata = () => {
                    setIsCameraReady(true);
                };
            }
            streamRef.current = stream;
        } catch (err) {
            console.error('Error accessing camera:', err);
        }
    };

    const captureImage = async ({
        videoRef,
        width,
        height,
        quality,
        format,
    }: _CaptureImageProps): Promise<Blob | null> => {
        if (!videoRef.current) return null;

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext('2d');
        if (!ctx) return null;

        ctx.drawImage(videoRef.current, 0, 0, width, height);

        return new Promise((resolve) => {
            canvas.toBlob(
                async (blob) => {
                    if (!blob) return resolve(null);

                    const optimized = await optimizeImage(blob, {
                        quality,
                        format,
                    });

                    setCapturedBlob(optimized);
                    resolve(optimized);
                },
                `image/${format}`,
                quality,
            );
        });
    };

    const stopCamera = () => {
        if (streamRef.current) {
            streamRef.current.getTracks().forEach((track) => track.stop());
            streamRef.current = null;
        }
        if (videoRef.current) {
            videoRef.current.srcObject = null;
        }

        setIsCameraReady(false);
    };

    const downloadImage = (format: _FormatImg) => {
        if (!previewUrl) return;

        const extension = typeof format === 'string' ? format.toLowerCase() : 'jpeg';

        const a = document.createElement('a');
        a.href = previewUrl;
        a.download = `captura.${extension}`;
        a.click();
    };

    const optimizeImage = async (
        blob: Blob,
        options: {
            maxWidth?: number;
            quality?: number;
            format?: 'jpeg' | 'png';
        },
    ): Promise<Blob> => {
        const { maxWidth = 800, quality = 0.7, format = 'jpeg' } = options;
        const img = await createImageBitmap(blob);
        const scale = Math.min(1, maxWidth / img.width);

        const canvas = document.createElement('canvas');
        canvas.width = img.width * scale;
        canvas.height = img.height * scale;

        const ctx = canvas.getContext('2d');
        ctx?.drawImage(img, 0, 0, canvas.width, canvas.height);

        return new Promise<Blob>((resolve) => {
            canvas.toBlob((resultBlob) => resolve(resultBlob ?? blob), `image/${format}`, quality);
        });
    };

    return {
        captureImage,
        downloadImage,
        optimizeImage,
        startCamera,
        stopCamera,
    };
};
