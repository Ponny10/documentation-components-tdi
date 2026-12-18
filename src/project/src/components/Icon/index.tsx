import type { _IconProps } from '../../models/components/icon';

export const Icon = ({ alt = '', className = '', src, styles }: _IconProps) => (
    <img alt={alt} className={`size-4 ${className}`.trim()} src={src} style={styles} />
);
