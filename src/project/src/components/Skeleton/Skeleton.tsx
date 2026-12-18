import type { _SkeletonProps, _SkeletonVariant } from '../../models/components/skeleton';

const variants: Record<_SkeletonVariant, string> = {
    rect: 'rounded',
    circle: 'rounded-full',
    text: 'rounded-sm',
};

export const Skeleton = ({
    variant = 'rect',
    animated = true,
    className = '',
    ...rest
}: _SkeletonProps) => (
    <span
        {...rest}
        aria-hidden="true"
        className={[
            'block bg-base-400',
            variants[variant],
            animated ? 'animate-pulse motion-reduce:animate-none' : '',
            className,
        ].join(' ')}
    />
);
