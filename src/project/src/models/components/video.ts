import type { CSSProperties, Ref, VideoHTMLAttributes } from 'react';

export type _VideoProps = Omit<VideoHTMLAttributes<HTMLVideoElement>, 'width' | 'height'> & {
    videoRef: Ref<HTMLVideoElement>;
    width?: CSSProperties['width'];
    height?: CSSProperties['height'];
};
