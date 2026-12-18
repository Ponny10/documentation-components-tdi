import { useState, useCallback, useRef, useEffect } from 'react';
import { FingerprintSdk } from '../services/FingerprintSdk';
import type { _FormatType } from 'models/components/fingerprint';

export const useFingerprintCapture = () => {
    const [readers, setReaders] = useState<string[]>([]);
    const [quality, setQuality] = useState<string | null>(null);
    const [intermediateData, setIntermediateData] = useState<string | null>(null);
    const [imageSrc, setImageSrc] = useState<string | null>(null);
    const [sdkInitialized, setSdkInitialized] = useState(false);
    const [isCapturing, setIsCapturing] = useState(false);
    const captureFormatRef = useRef<_FormatType>('Intermediate');
    const [captureFormat, setCaptureFormat] = useState<_FormatType>('Intermediate');
    const sdkRef = useRef<FingerprintSdk | null>(null);
    const currentReaderRef = useRef<string>('');
    const lastRawSampleRef = useRef<string | null>(null);

    const clearCaptureData = () => {
        setIntermediateData(null);
        setImageSrc(null);
        setQuality(null);
        lastRawSampleRef.current = null;
    };
    useEffect(() => {
        captureFormatRef.current = captureFormat;
    }, [captureFormat]);
    const parseSample = useCallback((samples: string) => {
        const sdk = sdkRef.current;
        if (!sdk) return;

        const format = window.Fingerprint.SampleFormat[captureFormatRef.current];
        const parsed = sdk.parseFingerprintSample(format, samples);

        if (captureFormatRef.current === 'Intermediate' && parsed.intermediateData) {
            setIntermediateData(parsed.intermediateData);
        }

        if (captureFormatRef.current === 'PngImage' && parsed.imageSrc) {
            setImageSrc(parsed.imageSrc);
            console.log('Imagen PNG capturada');
        }
    }, []);
    const changeFingerprint = () => {
        setCaptureFormat((res) => (res === 'Intermediate' ? 'PngImage' : 'Intermediate'));
        console.log(captureFormat);
    };

    const initializeSdk = useCallback(async () => {
        if (sdkRef.current) return;

        try {
            console.log('Inicializando SDK...');
            const sdk = new FingerprintSdk();
            sdk.onSamplesAcquired = (sample) => {
                lastRawSampleRef.current = sample.samples;
                parseSample(sample.samples);
                setIsCapturing(false);
            };

            sdk.onQualityReported = (event) => {
                setQuality(event.quality.toString());
            };

            sdkRef.current = sdk;
            setSdkInitialized(true);
            console.log('SDK inicializado');
            await enumerateDevices();
        } catch (err) {
            console.error('Error inicializando SDK:', err);
            setSdkInitialized(false);
        }
    }, [parseSample]);

    const enumerateDevices = useCallback(async () => {
        const sdk = sdkRef.current;
        if (!sdk) return;

        try {
            console.log('Buscando lectores...');
            const devices = await sdk.enumerateDevices();
            setReaders(devices || []);
        } catch (err) {
            console.error('Error enumerando lectores:', err);
            setReaders([]);
        }
    }, []);

    const startCapture = useCallback(
        async (reader: string) => {
            const sdk = sdkRef.current;
            if (!sdk || !reader) throw new Error('SDK no inicializado o lector no seleccionado');

            console.log('Iniciando captura...');
            clearCaptureData();

            currentReaderRef.current = reader;
            setIsCapturing(true);

            try {
                const format = window.Fingerprint.SampleFormat[captureFormatRef.current];
                await sdk.startAcquisition(format, reader);
            } catch (err) {
                setIsCapturing(false);
                throw err;
            }
        },
        [captureFormatRef.current],
    );

    const stopCapture = useCallback(async () => {
        try {
            await sdkRef.current?.stopAcquisition();
            setIsCapturing(false);
            setImageSrc(null);
        } catch (err) {
            console.error('Error al detener captura:', err);
        }
    }, []);

    const downloadData = useCallback(
        (format: _FormatType) => {
            const data = format === 'Intermediate' ? intermediateData : imageSrc;
            if (!data) return;

            const base64 = format === 'Intermediate' ? data : data.split(',')[1];

            try {
                const byteCharacters = atob(base64);
                const byteArray = new Uint8Array(
                    [...byteCharacters].map((byte) => byte.charCodeAt(0)),
                );
                const mimeType =
                    format === 'Intermediate' ? 'application/octet-stream' : 'image/png';
                const filename = format === 'Intermediate' ? 'fingerprint.bin' : 'fingerprint.png';
                const blob = new Blob([byteArray], { type: mimeType });
                const url = URL.createObjectURL(blob);

                const link = document.createElement('a');
                link.href = url;
                link.download = filename;
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
                URL.revokeObjectURL(url);
            } catch (err) {
                console.error('Error al generar archivo de descarga:', err);
            }
        },
        [intermediateData, imageSrc],
    );
    const refreshReaders = useCallback(() => {
        enumerateDevices();
    }, [enumerateDevices]);

    const reprocessLastSample = useCallback(() => {
        const raw = lastRawSampleRef.current;
        if (!raw) {
            console.warn('No hay muestra anterior para reprocesar');
            return;
        }
        parseSample(raw);
    }, [parseSample]);

    useEffect(() => {
        initializeSdk();
    }, [initializeSdk]);

    return {
        readers,
        quality,
        intermediateData,
        changeFingerprint,
        imageSrc,
        sdkInitialized,
        isCapturing,
        startCapture,
        stopCapture,
        downloadData,
        refreshReaders,
        reprocessLastSample,
    };
};
