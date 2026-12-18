import { useState, useRef, useEffect, useId } from 'react';

import { createPortal } from 'react-dom';

import { Svg } from 'components/Svg';
import type { _DropdownMenuProps, _DropdownOption } from 'models/components/dropdownMenu';

type MenuPosition = { top: number; left: number; width: number };

/** Values that mean "nothing selected" */
const isEmpty = (v: string | number | null | undefined) =>
    v === undefined || v === null || v === 0 || v === '';

export const DropdownMenu = ({
    options,
    onSelect,
    ariaLabel = 'Open menu',
    placeholder,
    value,
    className,
}: _DropdownMenuProps) => {
    const iconOnly = placeholder === undefined;

    // Derive the selected option from the controlled value.
    // Returns null when value is "empty" or not found in options yet.
    const deriveSelected = (): _DropdownOption | null => {
        if (isEmpty(value)) return null;
        return options.find((o) => o.value === String(value)) ?? null;
    };

    const [open, setOpen] = useState(false);
    const selected = deriveSelected();
    const menuId = useId();
    const [focusedIndex, setFocusedIndex] = useState(-1);
    const [menuPos, setMenuPos] = useState<MenuPosition>({ top: 0, left: 0, width: 0 });

    const triggerRef = useRef<HTMLButtonElement>(null);
    const listRef = useRef<HTMLUListElement>(null);

    useEffect(() => {
        if (!open) return;
        const updatePos = () => {
            if (!triggerRef.current) return;
            const rect = triggerRef.current.getBoundingClientRect();
            setMenuPos({
                top: rect.bottom + window.scrollY + 6,
                left: rect.left + window.scrollX,
                width: Math.max(rect.width, iconOnly ? 180 : rect.width),
            });
        };
        updatePos();
        window.addEventListener('scroll', updatePos, true);
        window.addEventListener('resize', updatePos);
        return () => {
            window.removeEventListener('scroll', updatePos, true);
            window.removeEventListener('resize', updatePos);
        };
    }, [open, iconOnly]);

    useEffect(() => {
        if (!open) return;
        const handler = (e: MouseEvent) => {
            const target = e.target as Node;
            if (triggerRef.current?.contains(target) || listRef.current?.contains(target)) return;
            setOpen(false);
            setFocusedIndex(-1);
        };
        document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, [open]);

    useEffect(() => {
        if (open && focusedIndex >= 0 && listRef.current) {
            const item = listRef.current.children[focusedIndex] as HTMLLIElement;
            item?.focus();
        }
    }, [focusedIndex, open]);

    // When the menu opens, scroll to the selected item
    useEffect(() => {
        if (!open || !listRef.current || !selected) return;
        const index = options.findIndex((o) => o.value === selected.value);
        if (index < 0) return;
        const item = listRef.current.children[index] as HTMLLIElement;
        item?.scrollIntoView({ block: 'nearest' });
    }, [open, options, selected]);

    const handleSelect = (option: _DropdownOption) => {
        if (selected?.value === option.value) {
            // Same item — deselect and report 0
            onSelect('0');
        } else {
            onSelect(option.value);
        }
        setOpen(false);
        setFocusedIndex(-1);
        triggerRef.current?.focus();
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (!open) {
            if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') {
                setOpen(true);
                setFocusedIndex(0);
                e.preventDefault();
            }
            return;
        }
        switch (e.key) {
            case 'ArrowDown':
                setFocusedIndex((i) => Math.min(i + 1, options.length - 1));
                e.preventDefault();
                break;
            case 'ArrowUp':
                setFocusedIndex((i) => Math.max(i - 1, 0));
                e.preventDefault();
                break;
            case 'Enter':
            case ' ': {
                const option = options[focusedIndex];
                if (option) handleSelect(option);
                e.preventDefault();
                break;
            }
            case 'Escape':
                setOpen(false);
                setFocusedIndex(-1);
                triggerRef.current?.focus();
                e.preventDefault();
                break;
            case 'Tab':
                setOpen(false);
                setFocusedIndex(-1);
                triggerRef.current?.focus();
                break;
        }
    };

    const menu = (
        <ul
            id={menuId}
            hidden={!open}
            ref={listRef}
            role="listbox"
            aria-label={ariaLabel}
            tabIndex={-1}
            style={{
                position: 'absolute',
                top: menuPos.top,
                left: menuPos.left,
                width: menuPos.width,
            }}
            className={[
                'z-[9999] bg-white border border-slate-200 rounded-xl p-1.5 min-w-max max-h-60 overflow-auto',
                'shadow-xl shadow-slate-200/60 list-none m-0',
                'transition-all duration-150 origin-top',
                open
                    ? 'opacity-100 scale-100 pointer-events-auto'
                    : 'opacity-0 scale-95 pointer-events-none',
            ].join(' ')}>
            {options.map((opt, i) => (
                <li
                    key={opt.value}
                    role="option"
                    aria-selected={selected?.value === opt.value}
                    tabIndex={open && focusedIndex === i ? 0 : -1}
                    onFocus={() => setFocusedIndex(i)}
                    onClick={() => handleSelect(opt)}
                    data-index={i}
                    className={[
                        'flex items-center justify-between gap-3 px-2.5 py-2 rounded-lg',
                        'cursor-pointer outline-none text-sm transition-colors duration-100',
                        selected?.value === opt.value
                            ? 'bg-indigo-50 text-base-500 font-medium'
                            : 'text-slate-700 hover:bg-slate-100 focus-visible:bg-slate-100',
                    ].join(' ')}>
                    <span className="flex-1 truncate">{opt.label}</span>
                    <span className="flex-shrink-0 font-mono text-[11px] text-slate-400 bg-slate-50 border border-slate-200 rounded px-1.5 py-0.5 tracking-tight">
                        {opt.value}
                    </span>
                </li>
            ))}
        </ul>
    );

    return (
        <div
            className={`relative ${iconOnly ? 'inline-flex' : 'inline-block w-full'} ${className ?? ''}`}
            onKeyDown={handleKeyDown}>
            <button
                ref={triggerRef}
                className={[
                    'inline-flex items-center justify-between cursor-pointer',
                    'border rounded-xl bg-white shadow-sm transition-all duration-150',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-base-500',
                    open
                        ? 'border-base-500 ring-2 ring-indigo-500/20'
                        : 'border-base-200 hover:border-slate-400 hover:shadow-md',
                    iconOnly
                        ? 'p-1.5 gap-0'
                        : 'gap-2 w-full px-2.5 py-1.5 text-sm font-medium text-slate-800',
                ].join(' ')}
                onClick={() => setOpen((v) => !v)}
                aria-label={ariaLabel}
                title={iconOnly ? ariaLabel : undefined}
                aria-haspopup="listbox"
                aria-expanded={open}
                aria-controls={menuId}
                type="button">
                {!iconOnly && (
                    <span className="flex-1 text-left truncate">
                        {selected ? (
                            selected.label
                        ) : (
                            <span className="text-base-400">{placeholder}</span>
                        )}
                    </span>
                )}
                <span
                    className={`flex-shrink-0 flex items-center justify-center transition-colors duration-150 ${open ? 'text-indigo-500' : 'text-base-400'}`}>
                    <Svg
                        name={open ? 'chevron_up' : 'chevron_down'}
                        tooltip={
                            iconOnly ? ariaLabel : open ? 'Cerrar opciones' : 'Mostrar opciones'
                        }
                        size={20}
                        className="text-base-500"
                    />
                </span>
            </button>

            {createPortal(menu, document.body)}
        </div>
    );
};
