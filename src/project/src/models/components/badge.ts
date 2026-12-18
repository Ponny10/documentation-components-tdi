import type { ReactNode } from 'react';

export type _BadgeProps = {
    ariaLabel?: string;
    bgColor?: string;
    className?: string;
    iconLeft?: ReactNode;
    iconRight?: ReactNode;
    onClick?: () => void;
    selected?: boolean;
    text: string;
    textColor?: string;
};
