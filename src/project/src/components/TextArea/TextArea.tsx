import { forwardRef, useId, useState } from 'react';

import ErrorTooltip from '../Select/ErrorToolTip';
import type { _TextAreaProps } from '../../models/components/textArea';

export const TextArea = forwardRef<HTMLTextAreaElement, _TextAreaProps>(
    ({ className = '', label, error, errorDisplay = 'text', ...props }, ref) => {
        const showErrorTooltip = !!error && errorDisplay === 'tooltip';
        const showErrorText = !!error && errorDisplay === 'text';
        const generatedId = useId();
        const id = props.id ?? generatedId;
        const errorId = error ? `${id}-error` : undefined;
        const [errorFocused, setErrorFocused] = useState(false);
        const describedBy =
            [props['aria-describedby'], errorId].filter(Boolean).join(' ') || undefined;

        return (
            <div className={`flex flex-col ${className}`}>
                {label && (
                    <label htmlFor={id} className="block text-xs text-base-700 font-semibold">
                        {label}
                    </label>
                )}

                <div
                    className="group/field relative flex flex-1 min-h-0"
                    onFocusCapture={() => setErrorFocused(true)}
                    onBlurCapture={(event) => {
                        if (!event.currentTarget.contains(event.relatedTarget as Node | null))
                            setErrorFocused(false);
                    }}>
                    <textarea
                        ref={ref}
                        className={`flex-1 min-h-0 w-full text-xs text-base-700 border p-2 rounded-sm focus:outline-none focus:ring-0 disabled:bg-gray-100 disabled:cursor-not-allowed ${
                            error
                                ? 'border-error focus:border-error'
                                : 'border-gray-300 focus:border-primary'
                        } ${showErrorTooltip ? 'pr-8' : ''}`}
                        {...props}
                        id={id}
                        aria-invalid={error ? true : props['aria-invalid']}
                        aria-describedby={describedBy}
                    />

                    {showErrorTooltip && (
                        <div className="absolute right-2 top-2 flex items-center">
                            <ErrorTooltip error={error} id={errorId} focused={errorFocused} />
                        </div>
                    )}
                </div>

                {showErrorText && (
                    <span id={errorId} className="ml-1 text-error text-sm leading-4 block">
                        {error}
                    </span>
                )}
            </div>
        );
    },
);

TextArea.displayName = 'TextArea';
