import type { ReactNode } from 'react';

import type { _typeSvg } from './svg';

export type _TypeButton =
    | 'error'
    | 'info'
    | 'outline'
    | 'base'
    | 'primary'
    | 'secondary'
    | 'tertiary'
    | 'ghost'
    | 'danger'
    | 'dangerSoft'
    | 'accent'
    | 'neutral'
    | 'success'
    | 'warning'
    | 'switch'
    | 'custom';

export type _ButtonSize = 'sm' | 'md' | 'lg';

export type _ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
    children?: ReactNode;
    className?: string;
    disabled?: boolean;
    onClick?: (e?: React.MouseEvent<HTMLButtonElement>) => void;
    onMouseDown?: (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void;
    style?: React.CSSProperties;
    text?: string;
    typeButton?: _TypeButton;
    size?: _ButtonSize;
    svgName?: _typeSvg;
    svgPosition?: 'left' | 'right' | 'only';
    svgSize?: number;
    svgFill?: string;
    svgHoverFill?: string;
    tooltip?: string;
    reasonDisabled?: string | string[];
    loading?: boolean;
};
