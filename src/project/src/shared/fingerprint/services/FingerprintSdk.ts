import type { _FingerprintSample, _FingerprintWebApi } from 'models/components/fingerprint';

export class FingerprintSdk implements _FingerprintWebApi {
    private sdkInstance: _FingerprintWebApi;

    constructor() {
        if (!window.Fingerprint) throw new Error('Fingerprint SDK no disponible');
        this.sdkInstance = new window.Fingerprint.WebApi();
        this.sdkInstance.onDeviceConnected = () => this.onDeviceConnected?.();
        this.sdkInstance.onDeviceDisconnected = () => this.onDeviceDisconnected?.();
        this.sdkInstance.onCommunicationFailed = () => this.onCommunicationFailed?.();
        this.sdkInstance.onSamplesAcquired = (sample: _FingerprintSample) =>
            this.onSamplesAcquired?.(sample);
        this.sdkInstance.onQualityReported = (event: { quality: number }) =>
            this.onQualityReported?.(event);
    }

    enumerateDevices() {
        return this.sdkInstance.enumerateDevices();
    }

    startAcquisition(format: number, deviceId: string) {
        return this.sdkInstance.startAcquisition(format, deviceId);
    }

    stopAcquisition() {
        return this.sdkInstance.stopAcquisition();
    }

    parseFingerprintSample = (
        format: number | null,
        sample: string,
    ): { imageSrc?: string; intermediateData?: string } => {
        const parsed = JSON.parse(sample) as (string | { Data: string })[];

        if (format === window.Fingerprint.SampleFormat.Intermediate) {
            const intermediateSample = parsed[0] as { Data: string };
            const base64 = window.Fingerprint.b64UrlTo64(intermediateSample.Data);
            return { intermediateData: base64 };
        }

        if (format === window.Fingerprint.SampleFormat.PngImage) {
            const base64 = window.Fingerprint.b64UrlTo64(parsed[0] as string);
            return { imageSrc: `data:image/png;base64,${base64}` };
        }

        return {};
    };

    onDeviceConnected: (() => void) | null = null;
    onDeviceDisconnected: (() => void) | null = null;
    onCommunicationFailed: (() => void) | null = null;
    onSamplesAcquired: ((sample: _FingerprintSample) => void) | null = null;
    onQualityReported: ((event: { quality: number }) => void) | null = null;
}
