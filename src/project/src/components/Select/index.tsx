import { forwardRef, useId, useState } from 'react';

import ErrorTooltip from './ErrorToolTip';
import type { _NativeSelectProps, _VariantSelect } from 'models/components/select';

const customSelect: Record<_VariantSelect, string> = {
    custom: '',
    default:
        'border border-base-300 rounded px-2 py-2 text-xs shadow-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-base-hover',
};

export const Select = forwardRef<HTMLSelectElement, _NativeSelectProps>((props, ref) => {
    const {
        id,
        label,
        name,
        value,
        defaultValue,
        options,
        onChange,
        onKeyDown,
        className = '',
        errorDisplay = 'tooltip',
        varianteSelect = 'default',
        classSelect = '',
        disabled = false,
        required = false,
        error,
        ...rest
    } = props;

    const [errorFocused, setErrorFocused] = useState(false);

    const showErrorTooltip = !!error && errorDisplay === 'tooltip';
    const showErrorText = errorDisplay === 'text';
    const generatedId = useId();
    const selectId = id ?? name ?? generatedId;
    const errorId = error ? selectId + '-error' : undefined;
    const describedBy = [rest['aria-describedby'], errorId].filter(Boolean).join(' ') || undefined;

    return (
        <div className={`flex flex-col ${className}`}>
            {label && (
                <label htmlFor={selectId} className="text-xs font-semibold text-base-700">
                    {label}
                    {required && <span className="text-red-500 ml-0.5">*</span>}
                </label>
            )}

            <div
                className="group/field relative flex items-center"
                onFocusCapture={() => setErrorFocused(true)}
                onBlurCapture={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                        setErrorFocused(false);
                    }
                }}>
                <select
                    {...rest}
                    ref={ref}
                    id={selectId}
                    className={`
                        ${customSelect[varianteSelect]}
                        ${classSelect}
                        ${disabled ? 'bg-base-200 cursor-not-allowed' : ''}
                        ${showErrorTooltip ? 'pr-8' : ''}
                        py-2 pr-2 rounded-sm bg-base-50 text-base-700 text-sm
                        transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-primary
                    `}
                    name={name}
                    onChange={(e) => onChange?.(e.target.value)}
                    onKeyDown={onKeyDown}
                    disabled={disabled}
                    required={required}
                    value={value ?? ''}
                    aria-invalid={error ? true : rest['aria-invalid']}
                    aria-describedby={describedBy}>
                    {defaultValue && (
                        <option value="" disabled hidden>
                            {defaultValue}
                        </option>
                    )}

                    {options.map((option) => (
                        <option
                            key={option.value}
                            value={option.value}
                            className="text-xs text-base-700 hover:bg-base-200">
                            {option.label}
                        </option>
                    ))}
                </select>

                {showErrorTooltip && (
                    <div className="absolute inset-y-0 right-0 pr-2 flex items-center">
                        <ErrorTooltip error={error} id={errorId} focused={errorFocused} />
                    </div>
                )}
            </div>

            {showErrorText && error && (
                <span id={errorId} className="ml-1 text-error text-sm leading-4 block">
                    {error}
                </span>
            )}
        </div>
    );
});

Select.displayName = 'Select';
