import type { ReactNode } from 'react';

import { getSvgTooltip } from '../Svg/tooltipCustom';
import { variantButtonMap, sizeButtonMap } from './variantCustom';
import { Svg } from '../Svg';
import type { _ButtonProps } from '../../models/components/button';

function getContent({
    icon,
    svgPosition,
    children,
    text,
}: {
    icon?: ReactNode;
    svgPosition: 'left' | 'right' | 'only';
    children?: ReactNode;
    text?: string;
}) {
    const content = children ?? text;

    if (!icon) return content;
    if (svgPosition === 'only') return icon;

    const flexClass = 'flex h-full w-full justify-center items-center gap-2 text-center';
    const iconWithMargin = <span className="flex">{icon}</span>;

    return (
        <span className={flexClass}>
            {svgPosition === 'left' && iconWithMargin}
            {content && content}
            {svgPosition === 'right' && iconWithMargin}
        </span>
    );
}

export default function Button({
    children,
    className = '',
    disabled,
    onClick,
    style = {},
    text,
    typeButton = 'base',
    size = 'sm',
    svgName,
    svgPosition = 'left',
    svgSize = 14,
    svgFill = 'currentColor',
    svgHoverFill,
    tooltip,
    reasonDisabled,
    title,
    type = 'button',
    loading = false,
    ...buttonProps
}: _ButtonProps) {
    const isDisabled = disabled || loading;

    const resolvedTooltip =
        tooltip ??
        (svgPosition === 'only'
            ? (title ?? (svgName ? getSvgTooltip(svgName) : undefined))
            : undefined);

    const disabledReasonText = Array.isArray(reasonDisabled)
        ? reasonDisabled.filter(Boolean).join(' | ')
        : reasonDisabled;

    const finalTooltip = disabled && disabledReasonText ? disabledReasonText : resolvedTooltip;

    const icon = svgName ? (
        <Svg
            name={svgName}
            size={svgSize}
            fill={svgFill}
            hoverFill={svgHoverFill}
            tooltip={resolvedTooltip}
        />
    ) : null;

    const content = loading ? (
        <span className="flex items-center justify-center gap-2">
            <span
                className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent"
                aria-hidden="true"
            />
            {children ?? text}
        </span>
    ) : (
        getContent({ icon, svgPosition, children, text })
    );
    const buttonClass = [
        'flex justify-center items-center transition-all duration-150 rounded hover:cursor-pointer',
        'disabled:cursor-not-allowed disabled:opacity-50 active:scale-98',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-base-400 focus-visible:ring-offset-1 dark:focus-visible:ring-offset-slate-950',
        sizeButtonMap[size],
        variantButtonMap[typeButton],
        className,
    ]
        .filter(Boolean)
        .join(' ');

    const buttonElement = (
        <button
            {...buttonProps}
            disabled={isDisabled}
            className={buttonClass}
            aria-busy={loading}
            onClick={onClick}
            style={style}
            title={disabled ? undefined : (finalTooltip ?? title)}
            aria-label={
                buttonProps['aria-label'] ??
                (svgPosition === 'only' ? (resolvedTooltip ?? svgName) : undefined)
            }
            type={type}>
            {content}
        </button>
    );

    return (
        <span
            className={disabled && finalTooltip ? 'inline-block' : 'contents'}
            title={disabled ? finalTooltip : undefined}>
            {buttonElement}
        </span>
    );
}
