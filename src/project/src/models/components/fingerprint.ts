export type _FingerprintSample = {
    sampleFormat: number;
    samples: string;
};

export interface _FingerprintWebApi {
    enumerateDevices: () => Promise<string[]>;
    onCommunicationFailed: (() => void) | null;
    onDeviceConnected: (() => void) | null;
    onDeviceDisconnected: (() => void) | null;
    onQualityReported: ((event: { quality: number }) => void) | null;
    onSamplesAcquired: ((sample: _FingerprintSample) => void) | null;
    startAcquisition: (format: number, reader: string) => Promise<void>;
    stopAcquisition: () => Promise<void>;
}

export type _FormatType = 'Intermediate' | 'PngImage';

export type CaptureActionsProps = {
    changeStateFingerprint: () => void;
    downloadData: (format: _FormatType) => void;
    featureSets: Blob[];
    handleStartCapture: () => void;
    handleStopCapture: () => void;
    imageSrc: string | null;
    intermediateData: string | null;
    isCapturing: boolean;
    registerFingerprints: () => void;
    searchFingerprint: () => void;
    selectedReader: string;
    dedoDonador: { dedoFk: number; dedo: string };
    searching: boolean;
};

export type _FingerImageProps = {
    src: string | null;
};

export type SearchResult = _ItemCatalog;

export type HandDetectorProps = {
    // Props comunes
    fingers?: Array<_ItemCatalog>;

    // Props para modo selección
    selectedFinger?: string;
    setSelectedFinger?: (fingerId: string) => void;

    // Props para modo visualización
    mode: 'selection' | 'view';
    registeredFingers?: number[]; // IDs de dedos registrados en BD

    // Props para manos
    showBothHands?: boolean; // Si mostrar ambas manos o solo la derecha
};
export type FingerprintFormProps = {
    fingers: Array<_ItemCatalog>;
    readers: string[];
    sdkInitialized: boolean;
    selectedFinger: string;
    setSelectedFinger: (value: string) => void;
};
