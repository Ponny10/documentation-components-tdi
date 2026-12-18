import { forwardRef, useId } from 'react';

import { useMergeRefs } from '@floating-ui/react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

import { Input } from 'components/Input';
import { Svg } from 'components/Svg';
import type { _ShowTimeOnlyProps, _TimeInputProps } from 'models/components/timer';

const TimeInput = forwardRef<HTMLInputElement, _TimeInputProps>(
    ({ clearable, inputRef, onClear, value, ...props }, ref) => {
        const mergedRef = useMergeRefs([ref, inputRef]);
        return (
            <Input
                {...props}
                value={value}
                readOnly
                ref={mergedRef}
                rightIcon={
                    clearable && value ? (
                        <Svg
                            name="x"
                            tooltip="Limpiar hora"
                            size={24}
                            className="absolute -mt-3 -right-1 text-base-700 hover:text-base-300 cursor-pointer"
                            onClick={(event) => {
                                event.stopPropagation();
                                onClear();
                            }}
                        />
                    ) : null
                }
            />
        );
    },
);

export const ShowTimeOnly = ({
    className = '',
    dateFormat = 'h:mm aa',
    disabled = false,
    error,
    id,
    isClearable = false,
    label,
    name,
    onBlur,
    onChange,
    onFocus,
    onKeyDown,
    placeholderText = 'Seleccione un horario',
    ref,
    required,
    timeCaption = 'Horario',
    timeIntervals = 1,
    value,
}: _ShowTimeOnlyProps) => {
    const generatedId = useId();

    return (
        <DatePicker
            customInput={
                <TimeInput
                    className={className}
                    label={label}
                    error={error}
                    clearable={isClearable && !disabled}
                    inputRef={ref}
                    onClear={() => onChange?.(null)}
                />
            }
            dateFormat={dateFormat}
            disabled={disabled}
            id={id ?? generatedId}
            name={name}
            onBlur={onBlur}
            onChange={onChange}
            onFocus={onFocus}
            onKeyDown={onKeyDown}
            placeholderText={placeholderText}
            required={required}
            selected={value ?? null}
            showTimeSelect
            showTimeSelectOnly
            timeCaption={timeCaption}
            timeIntervals={timeIntervals}
        />
    );
};
