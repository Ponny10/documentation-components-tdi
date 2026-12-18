import { useId, useLayoutEffect, useRef, useState } from 'react';

import { createPortal } from 'react-dom';
import { autoUpdate, flip, offset, shift, useFloating } from '@floating-ui/react';

import { typeSvgMap } from './typeCustom';
import { getSvgTooltip } from './tooltipCustom';
import type { _SvgProps } from '../../models/components/svg';

export const Svg = ({
    name,
    size = 24,
    fill = 'currentColor',
    hoverFill,
    onClick,
    onMouseDown,
    tooltip,
    className,
    referenceTarget = 'wrapper',
    clickable = true,
    loading = false,
}: _SvgProps) => {
    const [isHovered, setIsHovered] = useState(false);
    const [isFocused, setIsFocused] = useState(false);
    const tooltipId = useId();
    const containerRef = useRef<HTMLSpanElement>(null);
    const SvgIcon = typeSvgMap[name];
    const resolvedTooltip = tooltip ?? getSvgTooltip(name);
    const hasAction = clickable && Boolean(onClick || onMouseDown);
    const isClickable = hasAction && !loading;
    const tooltipOpen = (isHovered || isFocused) && Boolean(resolvedTooltip);

    const {
        refs: { setReference, setFloating },
        floatingStyles,
        isPositioned,
    } = useFloating({
        open: tooltipOpen,
        placement: 'top',
        strategy: 'fixed',
        middleware: [offset(8), flip({ padding: 8 }), shift({ padding: 8 })],
        whileElementsMounted: autoUpdate,
    });

    useLayoutEffect(() => {
        const reference =
            referenceTarget === 'icon'
                ? containerRef.current?.querySelector('svg')
                : containerRef.current;

        setReference(reference ?? null);

        return () => setReference(null);
    }, [name, loading, referenceTarget, setReference]);

    const tooltipElement =
        tooltipOpen && typeof document !== 'undefined'
            ? createPortal(
                  <span
                      ref={setFloating}
                      role="tooltip"
                      id={tooltipId}
                      style={{
                          ...floatingStyles,
                          visibility: isPositioned ? 'visible' : 'hidden',
                          maxWidth: 'calc(100vw - 16px)',
                          background: '#333',
                          color: '#fff',
                          padding: '4px 8px',
                          borderRadius: '4px',
                          whiteSpace: 'nowrap',
                          fontSize: '12px',
                          lineHeight: '18px',
                          zIndex: 2147483647,
                          pointerEvents: 'none',
                          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.18)',
                      }}>
                      {resolvedTooltip}
                  </span>,
                  document.body,
              )
            : null;

    return SvgIcon ? (
        <span
            ref={containerRef}
            role={hasAction ? 'button' : undefined}
            tabIndex={hasAction ? 0 : undefined}
            aria-label={hasAction ? resolvedTooltip || name : undefined}
            aria-disabled={hasAction && loading ? true : undefined}
            aria-describedby={tooltipOpen ? tooltipId : undefined}
            aria-busy={loading || undefined}
            className={
                hasAction
                    ? 'rounded focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2'
                    : undefined
            }
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            onKeyDown={(event) => {
                if (event.key === 'Escape' && tooltipOpen) {
                    setIsHovered(false);
                    setIsFocused(false);
                    event.stopPropagation();
                }
                if (!hasAction || (event.key !== 'Enter' && event.key !== ' ')) return;
                event.preventDefault();
                event.stopPropagation();
                if (!isClickable || event.repeat) return;
                const icon = containerRef.current?.querySelector('svg');
                if (onMouseDown)
                    icon?.dispatchEvent(
                        new MouseEvent('mousedown', { bubbles: true, cancelable: true }),
                    );
                if (onClick)
                    icon?.dispatchEvent(
                        new MouseEvent('click', { bubbles: true, cancelable: true }),
                    );
            }}
            style={{
                display: 'inline-block',
                position: 'relative',
                cursor: loading ? 'wait' : isClickable ? 'pointer' : 'inherit',
            }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onMouseDown={isClickable ? onMouseDown : undefined}>
            {loading ? (
                <svg
                    width={size}
                    height={size}
                    viewBox="0 0 24 24"
                    className={`animate-spin motion-reduce:animate-none ${className ?? ''}`}
                    style={{ fill: 'none' }}>
                    <circle cx="12" cy="12" r="10" stroke={fill} strokeWidth="4" opacity="0.25" />
                    <path
                        d="M4 12a8 8 0 018-8"
                        stroke={fill}
                        strokeWidth="4"
                        strokeLinecap="round"
                    />
                </svg>
            ) : (
                <SvgIcon
                    width={size}
                    height={size}
                    fill={isHovered && isClickable && hoverFill ? hoverFill : fill}
                    onClick={isClickable ? onClick : undefined}
                    className={className}
                />
            )}
            {tooltipElement}
        </span>
    ) : null;
};
