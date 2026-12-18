import { useEffect, useRef, useState } from 'react';

import {
    autoUpdate,
    flip,
    offset,
    shift,
    size,
    useFloating,
    useMergeRefs,
} from '@floating-ui/react';
import { createPortal } from 'react-dom';
import { useFormContext } from 'react-hook-form';

import { Input } from 'components/Input';
import { Svg } from 'components/Svg';
import { Text } from 'components/Text';
import Button from 'components/Button';
import type { _SelectProps } from 'models/components/select';

export const SelectConBusqueda = (props: _SelectProps) => {
    const {
        allowClear = true,
        className = '',
        disabled = false,
        label,
        loading = false,
        name = '',
        errorDisplay = 'tooltip',
        onChange,
        onOpen,
        onSearch,
        onScrollEnd,
        options,
        placeholder = 'Seleccione una opción',
        ref,
        required = false,
        remoteSearch = false,
        type,
        value = '',
        width,
        leftIcon,
        error,
        onClear,
    } = props;

    const [open, setOpen] = useState(false);
    const [search, setSearch] = useState('');
    const [searchChangedManually, setSearchChangedManually] = useState(false);
    const [highlightIndex, setHighlightIndex] = useState<number>(-1);

    const containerRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);
    const optionRefs = useRef<(HTMLDivElement | null)[]>([]);

    const {
        refs: { setReference, setFloating, floating },
        floatingStyles,
    } = useFloating({
        open,
        placement: 'bottom-start',
        strategy: 'fixed',
        middleware: [
            offset(4),
            flip({ padding: 8, altBoundary: true }),
            shift({ padding: 8, altBoundary: true }),
            size({
                padding: 8,
                altBoundary: true,
                apply({ availableHeight, elements, rects }) {
                    Object.assign(elements.floating.style, {
                        maxHeight: `${Math.max(0, availableHeight)}px`,
                        width: `${rects.reference.width}px`,
                    });
                },
            }),
        ],
        whileElementsMounted: autoUpdate,
    });
    const mergedInputRef = useMergeRefs([inputRef, setReference, ref]);

    const formContext = useFormContext();

    const validateField = () => formContext && formContext.trigger(name);

    const sinOpciones = !remoteSearch && !loading && options.length === 0;
    const placeholderFinal = sinOpciones ? 'Sin opciones disponibles' : placeholder;

    // Normalizador para mayúsculas/minúsculas y acentos
    const normalizeText = (str: string) =>
        str
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .toLowerCase();

    const valueToLabel = (val: unknown) => {
        if (val === null || val === undefined || val === '') return '';
        const found = options.find((opt) => opt.value == val);
        return found?.label ?? '';
    };

    const displayedSearch = searchChangedManually ? search : valueToLabel(value);

    // Filtrar opciones con normalización
    const filteredOptions = remoteSearch
        ? options
        : options.filter(
              (opt) =>
                  normalizeText(opt.label).includes(normalizeText(displayedSearch)) ||
                  (typeof opt.value === 'string' &&
                      normalizeText(opt.value).includes(normalizeText(displayedSearch))),
          );

    const handleSelect = (selectedValue: string | number | boolean) => {
        onChange?.(selectedValue);
        setSearchChangedManually(false);
        setSearch(valueToLabel(selectedValue));
        setOpen(false);
        validateField();

        // Enfocar siguiente input
        setTimeout(() => {
            const formElements = Array.from(
                document.querySelectorAll<HTMLInputElement | HTMLSelectElement>(
                    'input, select, textarea, button',
                ),
            ).filter((el) => !el.disabled && el.tabIndex !== -1);

            const currentIndex = formElements.findIndex((el) => el.name === name);
            const next = formElements[currentIndex + 1];
            next?.focus();
        }, 0);
    };

    const handleClear = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (onClear) {
            onClear();
        } else {
            onChange?.(null);
        }
        setSearch('');
        setSearchChangedManually(false);
        setOpen(false);
        setHighlightIndex(-1);
        inputRef.current?.focus();
        validateField();
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'ArrowDown') {
            e.preventDefault();
            setOpen(true);
            setHighlightIndex((prev) => {
                const next = prev + 1;
                return next >= filteredOptions.length ? 0 : next;
            });
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            setOpen(true);
            setHighlightIndex((prev) => {
                const next = prev - 1;
                return next < 0 ? filteredOptions.length - 1 : next;
            });
        } else if (e.key === 'Enter') {
            e.preventDefault();
            if (open && highlightIndex >= 0 && filteredOptions[highlightIndex]) {
                handleSelect(filteredOptions[highlightIndex].value);
            } else if (filteredOptions.length > 0) {
                handleSelect(filteredOptions[0].value);
            }
        } else if (e.key === 'Escape') {
            setOpen(false);
            setSearch(valueToLabel(value ?? ''));
            setSearchChangedManually(false);
            setHighlightIndex(-1);
            inputRef.current?.blur();
        } else if (e.key === 'Tab') {
            setOpen(false);
            setSearch(valueToLabel(value ?? ''));
            setSearchChangedManually(false);
            setHighlightIndex(-1);
            validateField();
        }
    };

    const toggleDropdown = () => {
        if (disabled) return;

        if (!open) {
            setOpen(true);
            onOpen?.();
            setSearch(valueToLabel(value ?? ''));
            setSearchChangedManually(false);
            setHighlightIndex(-1);
            inputRef.current?.focus();
        } else {
            setOpen(false);
        }
    };

    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            const target = e.target as Node;
            const clickedContainer = containerRef.current?.contains(target);
            const clickedDropdown = floating.current?.contains(target);

            if (!clickedContainer && !clickedDropdown) {
                setOpen(false);
                setHighlightIndex(-1);
                setSearchChangedManually(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [floating]);

    // Hacer scroll al moverse mediante las teclas de up/low
    useEffect(() => {
        if (highlightIndex >= 0 && optionRefs.current[highlightIndex]) {
            optionRefs.current[highlightIndex]?.scrollIntoView({
                block: 'nearest',
                behavior: 'smooth',
            });
        }
    }, [highlightIndex]);

    const hasValue =
        (typeof value === 'string' && value.trim() !== '') ||
        (typeof value === 'number' && !isNaN(value));
    const showClearButton = allowClear && hasValue && !disabled;

    return (
        <div className={`flex flex-col`} ref={containerRef}>
            <Input
                autoComplete="off"
                className={`text-base-300 ${className}`}
                disabled={disabled}
                label={label}
                name={name}
                required={required}
                onChange={(e) => {
                    if (disabled) return;
                    setSearch(e.target.value);
                    onSearch?.(e.target.value);
                    setSearchChangedManually(true);
                    setOpen(true);
                    onOpen?.();
                    setHighlightIndex(-1);
                }}
                onFocus={() => {
                    if (disabled) return;
                    setOpen(true);
                    onOpen?.();
                    if (!searchChangedManually) {
                        setSearch(valueToLabel(value));
                    }
                }}
                onKeyDown={handleKeyDown}
                placeholder={placeholderFinal}
                leftIcon={leftIcon}
                errorDisplay={errorDisplay}
                rightIcon={
                    <>
                        {showClearButton && (
                            <Svg
                                name="x"
                                fill="#bf626b"
                                size={12}
                                onMouseDown={(e) => handleClear(e)}
                                onClick={(e) => {
                                    e.preventDefault();
                                    e.stopPropagation();
                                }}
                            />
                        )}

                        {!disabled &&
                            (open ? (
                                <Svg
                                    name="chevron_up"
                                    fill="#bf626b"
                                    size={12}
                                    onClick={toggleDropdown}
                                    className="ml-1"
                                />
                            ) : (
                                <Svg
                                    name="chevron_down"
                                    fill="#bf626b"
                                    size={12}
                                    onClick={toggleDropdown}
                                    className="ml-1"
                                />
                            ))}
                    </>
                }
                textTransform="none"
                type={type}
                value={displayedSearch}
                width={width ?? undefined}
                error={error}
                ref={mergedInputRef}
            />

            {open &&
                !disabled &&
                (loading || filteredOptions.length > 0) &&
                createPortal(
                    <div
                        ref={setFloating}
                        className="bg-white border border-gray-200 rounded-sm shadow-lg overflow-y-auto"
                        style={{ ...floatingStyles, zIndex: 9999 }}
                        onScroll={(event) => {
                            const element = event.currentTarget;

                            if (
                                element.scrollTop + element.clientHeight >=
                                element.scrollHeight - 24
                            ) {
                                onScrollEnd?.();
                            }
                        }}>
                        {filteredOptions.length > 0 && (
                            <ul>
                                {filteredOptions.map((opt, index) => (
                                    <li key={index}>
                                        <div
                                            ref={(el) => {
                                                optionRefs.current[index] = el;
                                            }}>
                                            <Button
                                                typeButton="custom"
                                                className={`
                                                w-full h-auto py-1 text-sm transition-colors duration-150 cursor-pointer
                                                ${value === opt.value ? 'bg-base-50 text-base-700' : 'text-base-700'}
                                                ${index === highlightIndex ? 'bg-base-200' : ''} hover:bg-base-100
                                            `}
                                                onClick={(e) => {
                                                    e?.preventDefault();
                                                    handleSelect(opt.value);
                                                }}>
                                                <Text
                                                    text={opt.label}
                                                    custom
                                                    className="text-left w-full text-base-700"
                                                />
                                            </Button>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        )}
                        {loading && (
                            <div className="sticky bottom-0 flex justify-center bg-white/90 py-2">
                                <div className="h-5 w-5 animate-spin rounded-full border-2 border-base-200 border-t-base-700" />
                            </div>
                        )}
                    </div>,
                    document.body,
                )}
        </div>
    );
};
