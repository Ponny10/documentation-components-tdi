import { useId, useState } from 'react';

import { useMask } from '@react-input/mask';
import { useMergeRefs } from '@floating-ui/react';

import { getTextTransformClass } from './textTransform';
import { MASKS } from './mask';
import ErrorTooltip from '../Select/ErrorToolTip';
import type { _InputProps } from '../../models/components/input';

export const Input = (props: _InputProps) => {
    const {
        id,
        autoComplete = 'off',
        checked,
        className = '',
        onLabelChange,
        editableLabel = false,
        reserveErrorSpace = false,
        customMask,
        disabled = false,
        error,
        label,
        leftIcon,
        maskType,
        name,
        onChange,
        onEnterNext,
        onKeyDown,
        placeholder = '',
        ref,
        required = false,
        rightIcon,
        styles,
        success,
        errorDisplay = 'tooltip',
        textTransform = 'none',
        type = 'text',
        value,
        ...rest
    } = props;

    const isToggle = type === 'radio' || type === 'checkbox';
    const showErrorTooltip = !!error && errorDisplay === 'tooltip' && !isToggle;
    const showErrorText = errorDisplay === 'text';
    const generatedId = useId();
    const inputId = id ?? name ?? generatedId;
    const errorId = error ? `${inputId}-error` : undefined;
    const describedBy =
        [
            rest['aria-describedby'],
            error && (showErrorTooltip || showErrorText) ? errorId : undefined,
        ]
            .filter(Boolean)
            .join(' ') || undefined;
    const [errorFocused, setErrorFocused] = useState(false);

    const inputValue = 'value' in props ? (value ?? '') : undefined;

    const maskConfig = maskType ? MASKS[maskType] : customMask ? customMask : null;
    // Both legacy mask modes use the same hook and native input.
    const maskRef = useMask(maskConfig ?? {});
    const inputRef = useMergeRefs([maskConfig ? maskRef : null, ref]);

    const focusColor = error
        ? 'focus:ring-error focus:border-error'
        : success
          ? 'focus:ring-success focus:border-success'
          : 'focus:ring-primary focus:border-primary';

    const borderColor = error ? 'border-error' : success ? 'border-success' : 'border-gray-300';

    const toggleClasses = 'cursor-pointer disabled:cursor-not-allowed';

    const inputClasses = isToggle
        ? `${toggleClasses} ${className}`.trim()
        : `
        w-full py-2 text-xs text-base-700
        ${leftIcon ? 'pl-[2.0rem]' : 'pl-2'}
        ${rightIcon && showErrorTooltip ? 'pr-[4.5rem]' : rightIcon || showErrorTooltip ? 'pr-[2.0rem]' : 'pr-2'}
        border rounded-sm shadow-xs
        ${borderColor}
        focus:outline-none focus:ring-0 ${focusColor}
        disabled:bg-gray-100 disabled:cursor-not-allowed
        ${getTextTransformClass(textTransform)}
        ${className}
    `.trim();

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        onKeyDown?.(e);
        if (e.defaultPrevented) return;

        if (e.key === 'Enter') {
            e.preventDefault();
            if (onEnterNext) {
                onEnterNext();
                return;
            }

            const form = e.currentTarget.form;
            if (!form) return;

            const elements = Array.from(form.elements) as HTMLElement[];
            const index = elements.indexOf(e.currentTarget);

            // Buscar siguiente input habilitado
            for (let i = index + 1; i < elements.length; i++) {
                const next = elements[i];
                if (
                    next instanceof HTMLElement &&
                    !next.matches(':disabled') &&
                    next.tabIndex >= 0 &&
                    !next.matches('input[type=hidden]')
                ) {
                    next.focus();
                    if (document.activeElement === next) break;
                }
            }
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (textTransform === 'uppercase') e.target.value = e.target.value.toUpperCase();
        onChange?.(e);
    };

    const InputElement = (
        <input
            {...rest}
            autoComplete={autoComplete}
            id={inputId}
            required={required}
            type={type}
            name={name}
            placeholder={placeholder}
            disabled={disabled}
            value={inputValue}
            onChange={handleChange}
            ref={inputRef}
            checked={checked}
            className={inputClasses}
            style={styles}
            onKeyDown={handleKeyDown}
            aria-invalid={error ? true : rest['aria-invalid']}
            aria-describedby={describedBy}
        />
    );

    return (
        <div style={{ width: props.width && props.width, ...styles }}>
            {label !== undefined && label !== null && !isToggle && (
                <label
                    htmlFor={inputId}
                    className={`block text-xs text-base-700 font-semibold ${required ? 'after:content-["*"] after:text-lg after:ml-0.5 after:text-error after:leading-none after:align-middle' : ''}`}>
                    {label}
                </label>
            )}

            <div
                className={`group/field relative ${className} flex items-center gap-2`}
                onFocusCapture={() => setErrorFocused(true)}
                onBlurCapture={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                        setErrorFocused(false);
                    }
                }}>
                {leftIcon && (
                    <div className="absolute inset-y-0 left-0 pl-1 flex items-center ">
                        {leftIcon}
                    </div>
                )}

                {InputElement}

                {isToggle &&
                    (editableLabel ? (
                        <input
                            autoComplete={autoComplete}
                            type="text"
                            defaultValue={label}
                            onChange={(e) => onLabelChange?.(e.target.value)}
                            className="text-xs text-base-700 border-b border-gray-300 pb-2 focus:outline-none focus:border-primary bg-transparent"
                        />
                    ) : (
                        label !== undefined &&
                        label !== null && (
                            <label
                                htmlFor={inputId}
                                className="text-xs text-base-700 cursor-pointer select-none">
                                {label}
                            </label>
                        )
                    ))}

                {(rightIcon || showErrorTooltip) && (
                    <div className="absolute inset-y-0 right-0 pr-3 flex items-center gap-1">
                        {showErrorTooltip && (
                            <ErrorTooltip error={error} id={errorId} focused={errorFocused} />
                        )}
                        {rightIcon && (
                            <div className="flex items-center cursor-pointer">{rightIcon}</div>
                        )}
                    </div>
                )}
            </div>

            {showErrorText &&
                (reserveErrorSpace ? (
                    <span id={errorId} className="ml-1 text-error text-sm leading-4 block min-h-4">
                        {error ?? ''}
                    </span>
                ) : (
                    error && (
                        <span id={errorId} className="ml-1 text-error text-sm leading-4 block">
                            {error}
                        </span>
                    )
                ))}
        </div>
    );
};
