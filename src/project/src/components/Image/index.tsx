import type { _IconProps } from '../../models/components/icon';

export const Image = ({ alt = '', className = '', src, styles }: _IconProps) => {
    const hasWidth = /(?:^|\s)!?(?:w|size)-\S+/.test(className);
    const hasHeight = /(?:^|\s)!?(?:h|size)-\S+/.test(className);

    return (
        <img
            alt={alt}
            className={`${hasWidth ? '' : 'w-44'} ${hasHeight ? '' : 'h-36'} ${className}`.trim()}
            src={src}
            style={styles}
        />
    );
};
