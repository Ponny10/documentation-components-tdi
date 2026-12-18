import { Text } from '../Text';
import type { _BadgeProps } from '../../models/components/badge';

export const Badge = ({
    ariaLabel,
    bgColor = 'bg-white',
    className = '',
    iconLeft,
    iconRight,
    onClick,
    selected,
    text = '',
    textColor,
}: _BadgeProps) => {
    const content = (
        <>
            {iconLeft}
            <Text text={text} custom className={`${textColor ?? 'text-base-700'}`} />
            {iconRight}
        </>
    );
    const _className =
        `flex w-fit items-center rounded-full gap-1 px-3 py-1 text-xs ${bgColor} ${className}`.trim();

    if (onClick) {
        return (
            <button
                type="button"
                aria-label={ariaLabel}
                aria-pressed={selected}
                onClick={onClick}
                className={`${_className} cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-base-700 ${selected ? 'ring-2 ring-base-700' : ''}`}>
                {content}
            </button>
        );
    }

    return <span className={_className}>{content}</span>;
};
