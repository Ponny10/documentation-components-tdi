export type _ImageCaptureProps = {
    className?: string;
    format?: _FormatImg;
    frameRate?: number;
    height?: number;
    maxOutputWidth?: number;
    onCapture?: (blob: Blob) => void;
    onConfirm?: () => void;
    preview?: boolean;
    quality?: number;
    width?: number;
};
export type _ImageCaptureActionsProps = {
    isCapturing: boolean;
    isCameraReady: boolean;
    onCapture: () => void;
};

export type _ImageCaptureControllerParams = {
    format: _FormatImg;
    frameRate: number;
    height: number;
    maxOutputWidth: number;
    onCapture?: (blob: Blob) => void;
    quality: number;
    width: number;
};

export type _CaptureImageProps = {
    format: _FormatImg;
    height: number;
    quality: number;
    videoRef: React.RefObject<HTMLVideoElement | null>;
    width: number;
};

export type _FormatImg = 'jpeg' | 'png';
