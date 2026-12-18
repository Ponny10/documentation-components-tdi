import { useState, useRef, useEffect, useLayoutEffect } from 'react';

import { createPortal } from 'react-dom';

import { Svg } from 'components/Svg';
import type { _typeSvg } from 'models/components/svg';

export type ActionItem = {
    key: string;
    label: string;
    name: _typeSvg | string;
    onClick: () => void;
    /** Si es true se muestra deshabilitado (no ejecuta onClick) */
    disabled?: boolean;
    /** Texto que se muestra como title cuando está deshabilitado */
    disabledReason?: string;
    /** Clases del ícono (ej. 'fill-green-600') */
    iconClassName?: string;
    /** Estilo rojo para acciones destructivas */
    danger?: boolean;
};

type ActionsDropdownProps = {
    items: ActionItem[];
    ariaLabel?: string;
    triggerIcon?: _typeSvg;
    triggerSize?: number;
    className?: string;
    /** Ancho del menú en px (default 260) */
    width?: number;
    /** Alto máximo del menú en px; si hay más items, hace scroll (default 320) */
    height?: number;
    /** Separación en px entre el trigger y el menú (default 6) */
    gap?: number;
};

type MenuPosition = { top: number; left: number };

const VIEWPORT_MARGIN = 8;

const ActionsDropdown = ({
    items,
    ariaLabel = 'Acciones',
    triggerIcon = 'ellipsis',
    triggerSize = 20,
    className,
    width = 260,
    height = 320,
    gap = 6,
}: ActionsDropdownProps) => {
    const [open, setOpen] = useState(false);
    const [pos, setPos] = useState<MenuPosition>({ top: 0, left: 0 });

    const triggerRef = useRef<HTMLButtonElement>(null);
    const listRef = useRef<HTMLUListElement>(null);

    const close = (returnFocus = false) => {
        setOpen(false);
        if (returnFocus) triggerRef.current?.focus();
    };

    // Posiciona el menú (fixed): alineado a la derecha del trigger y
    // volteado hacia arriba si no cabe abajo
    useLayoutEffect(() => {
        if (!open || !triggerRef.current || !listRef.current) return;
        const rect = triggerRef.current.getBoundingClientRect();
        const menuHeight = listRef.current.offsetHeight;

        let top = rect.bottom + gap;
        if (
            top + menuHeight > window.innerHeight - VIEWPORT_MARGIN &&
            rect.top - gap - menuHeight > VIEWPORT_MARGIN
        ) {
            top = rect.top - gap - menuHeight;
        }

        const left = Math.max(
            VIEWPORT_MARGIN,
            Math.min(rect.right - width, window.innerWidth - width - VIEWPORT_MARGIN),
        );
        setPos({ top, left });
    }, [open, items.length, width, height, gap]);

    // Cerrar al hacer clic fuera, scroll o resize
    useEffect(() => {
        if (!open) return;

        const onMouseDown = (e: MouseEvent) => {
            const target = e.target as Node;
            if (triggerRef.current?.contains(target) || listRef.current?.contains(target)) return;
            close();
        };
        const onScrollOrResize = (e: Event) => {
            // No cerrar si el scroll ocurre dentro del propio menú
            if (listRef.current && e.target instanceof Node && listRef.current.contains(e.target))
                return;
            close();
        };

        document.addEventListener('mousedown', onMouseDown);
        window.addEventListener('scroll', onScrollOrResize, true);
        window.addEventListener('resize', onScrollOrResize);
        return () => {
            document.removeEventListener('mousedown', onMouseDown);
            window.removeEventListener('scroll', onScrollOrResize, true);
            window.removeEventListener('resize', onScrollOrResize);
        };
    }, [open]);

    // Al abrir, enfocar el primer item habilitado
    useEffect(() => {
        if (!open) return;
        listRef.current?.querySelector<HTMLButtonElement>('button:not(:disabled)')?.focus();
    }, [open]);

    const focusSibling = (direction: 1 | -1) => {
        const buttons = Array.from(
            listRef.current?.querySelectorAll<HTMLButtonElement>('button:not(:disabled)') ?? [],
        );
        if (!buttons.length) return;
        const current = buttons.indexOf(document.activeElement as HTMLButtonElement);
        const next = (current + direction + buttons.length) % buttons.length;
        buttons[next].focus();
    };

    const handleMenuKeyDown = (e: React.KeyboardEvent) => {
        switch (e.key) {
            case 'ArrowDown':
                e.preventDefault();
                focusSibling(1);
                break;
            case 'ArrowUp':
                e.preventDefault();
                focusSibling(-1);
                break;
            case 'Escape':
                e.preventDefault();
                close(true);
                break;
            case 'Tab':
                close();
                break;
        }
    };

    const handleItemClick = (item: ActionItem) => {
        if (item.disabled) return;
        close();
        item.onClick();
    };

    const menu = open ? (
        <ul
            ref={listRef}
            role="menu"
            aria-label={ariaLabel}
            onKeyDown={handleMenuKeyDown}
            style={{
                position: 'fixed',
                top: pos.top,
                left: pos.left,
                width,
                maxHeight: height,
            }}
            className="z-5 m-0 list-none overflow-auto rounded-xl border border-slate-200 bg-white p-1.5 shadow-xl shadow-slate-200/60">
            {items.map((item) => (
                <li key={item.key} role="none">
                    <button
                        type="button"
                        role="menuitem"
                        disabled={item.disabled}
                        title={item.disabled ? item.disabledReason : undefined}
                        onClick={(e) => {
                            e.stopPropagation();
                            handleItemClick(item);
                        }}
                        className={[
                            'flex w-full items-center gap-3 rounded-lg px-2.5 py-2 text-left text-sm outline-none transition-colors duration-100',
                            item.disabled
                                ? 'cursor-not-allowed text-slate-400 opacity-60'
                                : item.danger
                                  ? 'cursor-pointer text-red-600 hover:bg-red-50 focus-visible:bg-red-50'
                                  : 'cursor-pointer text-slate-700 hover:bg-slate-100 focus-visible:bg-slate-100',
                        ].join(' ')}>
                        <Svg
                            name={item.name as _typeSvg}
                            size={18}
                            className={
                                item.iconClassName ??
                                (item.disabled
                                    ? 'fill-base-300'
                                    : item.danger
                                      ? 'fill-red-600'
                                      : 'fill-base-700')
                            }
                        />
                        <span className="flex-1 truncate">{item.label}</span>
                    </button>
                </li>
            ))}
        </ul>
    ) : null;

    return (
        <div className={`relative inline-flex ${className ?? ''}`}>
            <button
                ref={triggerRef}
                type="button"
                aria-label={ariaLabel}
                aria-haspopup="menu"
                aria-expanded={open}
                title={ariaLabel}
                onClick={(e) => {
                    e.stopPropagation();
                    setOpen((v) => !v);
                }}
                className={[
                    'inline-flex cursor-pointer items-center justify-center rounded-lg border-0 bg-transparent p-1.5 transition-colors duration-150',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-base-500',
                    open ? 'bg-slate-100' : 'hover:bg-slate-100',
                ].join(' ')}>
                <Svg name={triggerIcon} size={triggerSize} className="fill-base-700" />
            </button>
            {createPortal(menu, document.body)}
        </div>
    );
};

export default ActionsDropdown;
