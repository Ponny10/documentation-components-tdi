import { useState, useRef, useEffect, useId } from 'react';

import { createPortal } from 'react-dom';

import { Input } from 'components/Input';
import { Svg } from 'components/Svg';
import type {
    _MultiSelectDropdownProps,
    _MultiSelectOption,
} from 'models/components/multiSelectDropdown';

type MenuPosition = { top: number; left: number; width: number };

const toStringArray = (v?: (string | number)[] | null): string[] => (v ?? []).map(String);

const defaultSelectedLabel = (count: number) => `${count} seleccionados`;

export const MultiSelectDropdown = ({
    options,
    onSelect,
    ariaLabel = 'Open menu',
    allowClear = true,
    disabled = false,
    error,
    label,
    name,
    onClear,
    onOpen,
    placeholder = 'Seleccionar...',
    required = false,
    value,
    className,
    width,
    selectedLabel = defaultSelectedLabel,
    showSelectAll = false,
    selectAllLabel = 'Seleccionar todos',
}: _MultiSelectDropdownProps) => {
    const values = toStringArray(value);
    const selected = options.filter((option) => values.includes(option.value));
    const firstSelectedValue = selected[0]?.value;
    const menuId = useId();
    const inputId = name ?? menuId + '-trigger';
    const [open, setOpen] = useState(false);
    const [focusedIndex, setFocusedIndex] = useState(-1);
    const [menuPos, setMenuPos] = useState<MenuPosition>({ top: 0, left: 0, width: 0 });

    const wrapperRef = useRef<HTMLDivElement>(null);
    const triggerRef = useRef<HTMLInputElement>(null);
    const listRef = useRef<HTMLUListElement>(null);

    if (disabled && open) {
        setOpen(false);
        setFocusedIndex(-1);
    }
    const toggleOpen = () => {
        if (disabled) return;
        if (!open) onOpen?.();
        setOpen(!open);
        setFocusedIndex(-1);
    };

    useEffect(() => {
        if (!open) return;
        const updatePos = () => {
            if (!triggerRef.current) return;
            const rect = triggerRef.current.getBoundingClientRect();
            setMenuPos({
                top: rect.bottom + window.scrollY + 6,
                left: rect.left + window.scrollX,
                width: Math.max(rect.width, 180),
            });
        };
        updatePos();
        window.addEventListener('scroll', updatePos, true);
        window.addEventListener('resize', updatePos);
        return () => {
            window.removeEventListener('scroll', updatePos, true);
            window.removeEventListener('resize', updatePos);
        };
    }, [open]);

    useEffect(() => {
        if (!open) return;
        const handler = (e: MouseEvent) => {
            const target = e.target as Node;
            if (wrapperRef.current?.contains(target) || listRef.current?.contains(target)) return;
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

    const indexOffset = showSelectAll ? 1 : 0;

    // When the menu opens, scroll to the first selected item
    useEffect(() => {
        if (!open || !listRef.current || firstSelectedValue === undefined) return;
        const index = options.findIndex((o) => o.value === firstSelectedValue);
        if (index < 0) return;
        const item = listRef.current.children[index + indexOffset] as HTMLLIElement;
        item?.scrollIntoView({ block: 'nearest' });
    }, [open, options, firstSelectedValue, indexOffset]);

    const isSelected = (opt: _MultiSelectOption) => selected.some((s) => s.value === opt.value);
    const allSelected =
        options.length > 0 && options.every((option) => values.includes(option.value));
    // The select-all row (when shown) takes index 0 in keyboard navigation,
    // pushing every real option's index by one.

    const toggleOption = (option: _MultiSelectOption) => {
        if (disabled) return;
        const next = values.includes(option.value)
            ? values.filter((value) => value !== option.value)
            : [...values, option.value];
        onSelect(next);
        // Menu intentionally stays open — multi-select keeps picking
        // until the user clicks away or presses Escape.
    };

    const toggleAll = () => {
        if (disabled) return;
        const next = allSelected ? [] : options;
        onSelect(next.map((o) => o.value));
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (disabled || e.defaultPrevented) return;
        if (['Enter', ' ', 'ArrowDown', 'ArrowUp', 'Escape', 'Tab'].includes(e.key)) {
            e.stopPropagation();
        }
        if (!open) {
            if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') {
                onOpen?.();
                setOpen(true);
                setFocusedIndex(0);
                e.preventDefault();
            }
            return;
        }
        switch (e.key) {
            case 'ArrowDown':
                setFocusedIndex((i) => Math.min(i + 1, options.length - 1 + indexOffset));
                e.preventDefault();
                break;
            case 'ArrowUp':
                setFocusedIndex((i) => Math.max(i - 1, 0));
                e.preventDefault();
                break;
            case 'Enter':
            case ' ':
                if (showSelectAll && focusedIndex === 0) {
                    toggleAll();
                    e.preventDefault();
                } else if (focusedIndex >= 0) {
                    const option = options[focusedIndex - indexOffset];
                    if (option) toggleOption(option);
                    e.preventDefault();
                }
                break;
            case 'Escape':
                e.preventDefault();
                triggerRef.current?.focus();
                setOpen(false);
                setFocusedIndex(-1);
                break;
            case 'Tab':
                setOpen(false);
                setFocusedIndex(-1);
                triggerRef.current?.focus();
                break;
        }
    };

    const triggerLabel = selected.length > 0 ? selectedLabel(selected.length) : '';

    const handleClear = (event: React.MouseEvent) => {
        event.preventDefault();
        event.stopPropagation();
        if (disabled) return;
        onClear?.();
        if (!onClear) onSelect([]);
        setOpen(false);
        setFocusedIndex(-1);
        triggerRef.current?.focus();
    };

    const menu = (
        <ul
            id={menuId}
            hidden={!open || disabled}
            onKeyDown={handleKeyDown}
            ref={listRef}
            role="listbox"
            aria-label={ariaLabel}
            aria-multiselectable="true"
            tabIndex={-1}
            style={{
                position: 'absolute',
                top: menuPos.top,
                left: menuPos.left,
                width: menuPos.width,
            }}
            className={[
                'z-[9999] w-full bg-white border border-gray-200 rounded-sm max-h-60 overflow-y-auto',
                'shadow-lg list-none m-0',
                open
                    ? 'opacity-100 scale-100 pointer-events-auto'
                    : 'opacity-0 scale-95 pointer-events-none',
            ].join(' ')}>
            {showSelectAll && (
                <li
                    role="option"
                    aria-selected={allSelected}
                    tabIndex={open && focusedIndex === 0 ? 0 : -1}
                    onFocus={() => setFocusedIndex(0)}
                    onClick={toggleAll}
                    data-index={0}
                    className={[
                        'flex items-center gap-2 px-2 py-1 rounded-sm mb-1',
                        'border-b border-gray-200',
                        'cursor-pointer outline-none text-xs transition-colors duration-150',
                        allSelected
                            ? 'bg-base-50 text-base-700 font-medium'
                            : 'text-base-700 hover:bg-base-50 focus-visible:bg-base-50',
                    ].join(' ')}>
                    <input
                        aria-label={selectAllLabel}
                        checked={allSelected}
                        className="h-4 w-4 accent-primary"
                        readOnly
                        tabIndex={-1}
                        aria-hidden="true"
                        style={{ pointerEvents: 'none' }}
                        type="checkbox"
                    />
                    <span className="flex-1 truncate font-medium">{selectAllLabel}</span>
                </li>
            )}
            {options.map((opt, i) => {
                const checked = isSelected(opt);
                return (
                    <li
                        key={opt.value}
                        role="option"
                        aria-selected={checked}
                        tabIndex={open && focusedIndex === i + indexOffset ? 0 : -1}
                        onFocus={() => setFocusedIndex(i + indexOffset)}
                        onClick={() => toggleOption(opt)}
                        data-index={i + indexOffset}
                        className={[
                            'flex items-center gap-2 px-2 py-1 rounded-sm',
                            'cursor-pointer outline-none text-xs transition-colors duration-150',
                            checked
                                ? 'bg-base-50 text-base-700 font-medium'
                                : 'text-base-700 hover:bg-base-50 focus-visible:bg-base-50',
                        ].join(' ')}>
                        <input
                            aria-label={opt.label}
                            checked={checked}
                            className="h-4 w-4 accent-primary"
                            readOnly
                            tabIndex={-1}
                            aria-hidden="true"
                            style={{ pointerEvents: 'none' }}
                            type="checkbox"
                        />
                        <span className="flex-1 truncate">{opt.label}</span>
                    </li>
                );
            })}
        </ul>
    );

    return (
        <div className={`relative flex flex-col ${className ?? ''}`} ref={wrapperRef}>
            {label !== undefined && label !== null && (
                <label
                    className={`mb-0.5 block text-xs font-semibold text-base-700 ${required ? 'after:ml-0.5 after:text-lg after:leading-none after:align-middle after:text-error after:content-["*"]' : ''}`}
                    htmlFor={inputId}>
                    {label}
                </label>
            )}
            <Input
                id={inputId}
                role="combobox"
                aria-expanded={open && !disabled}
                aria-controls={menuId}
                aria-haspopup="listbox"
                onKeyDown={handleKeyDown}
                aria-label={ariaLabel}
                className="text-base-300"
                disabled={disabled}
                error={error}
                name={name}
                placeholder={selected.length === 0 ? placeholder : ''}
                readOnly
                ref={triggerRef}
                rightIcon={
                    <>
                        {allowClear && selected.length > 0 && !disabled && (
                            <Svg
                                name="x"
                                fill="#bf626b"
                                size={12}
                                onMouseDown={handleClear}
                                onClick={(event) => {
                                    event.preventDefault();
                                    event.stopPropagation();
                                }}
                            />
                        )}
                        {!disabled && (
                            <Svg
                                name={open ? 'chevron_up' : 'chevron_down'}
                                fill="#bf626b"
                                size={12}
                                onClick={toggleOpen}
                                className="ml-1"
                            />
                        )}
                    </>
                }
                value={triggerLabel}
                width={width}
                onClick={toggleOpen}
            />

            {createPortal(menu, document.body)}
        </div>
    );
};
