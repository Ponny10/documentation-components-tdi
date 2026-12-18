import type { _VideoProps } from '../../models/components/video';

export const Video = ({
    autoPlay = true,
    className = '',
    height = 'auto',
    muted = true,
    playsInline = true,
    style,
    videoRef,
    width = '100%',
    ...props
}: _VideoProps) => {
    return (
        <video
            {...props}
            autoPlay={autoPlay}
            className={className}
            height={typeof height === 'number' ? height : undefined}
            muted={muted}
            playsInline={playsInline}
            ref={videoRef}
            style={{ width, height, ...style }}
            width={typeof width === 'number' ? width : undefined}
        />
    );
};
