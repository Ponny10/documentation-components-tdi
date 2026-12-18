import { forwardRef } from 'react';

import { useMergeRefs } from '@floating-ui/react';
import 'react-datepicker/dist/react-datepicker.css';
import { es } from 'date-fns/locale';
import DatePicker from 'react-datepicker';

import { Input } from 'components/Input';
import { DATE_MASK, DATE_TIME_MASK } from 'components/Input/mask';
import { Svg } from 'components/Svg';
import { Text } from 'components/Text';
import type {
    _DatePickerCustomInputProps,
    _DatePickerInputProps,
} from 'models/components/datePicker';

const CustomInput = forwardRef<HTMLInputElement, _DatePickerCustomInputProps>(
    ({ clearable, error, errorDisplay, inputReadOnly, inputRef, onClear, value, ...rest }, ref) => {
        // react-datepicker and React Hook Form must share the native input.
        const mergedRef = useMergeRefs([ref, inputRef]);
        return (
            <Input
                {...rest}
                error={errorDisplay === 'tooltip' ? error : undefined}
                errorDisplay={errorDisplay}
                readOnly={inputReadOnly}
                ref={mergedRef}
                type="text"
                value={value}
                rightIcon={
                    clearable && value ? (
                        <Svg
                            name="x"
                            tooltip="Limpiar fecha"
                            size={16}
                            className="text-base-700 hover:text-base-300 cursor-pointer"
                            onClick={(e) => {
                                e.stopPropagation();
                                onClear();
                            }}
                        />
                    ) : null
                }
            />
        );
    },
);

const DatePickerInput = ({
    autoComplete = 'off',
    className = '',
    dateFormat = 'dd/MM/yyyy',
    disabled = false,
    error,
    errorDisplay = 'text',
    inputReadOnly = false,
    isClearable = true,
    label,
    maxDate,
    minDate,
    name,
    onChange,
    placeholder = 'Selecciona una fecha',
    ref,
    required = false,
    selected,
    showTimeSelect = false,
    success,
    value,
    ...rest
}: _DatePickerInputProps) => {
    const focusColor = error
        ? 'focus:ring-error focus:border-error'
        : success
          ? 'focus:ring-success focus:border-success'
          : 'focus:ring-primary focus:border-primary';

    const borderColor = error ? 'border-error' : success ? 'border-success' : 'border-gray-300';

    const inputClasses = `
        text-base-700
        ${borderColor}
        focus:outline-none focus:ring-0 ${focusColor}
        disabled:bg-gray-100 disabled:cursor-not-allowed
        ${className}
    `;

    const finalValue = value !== undefined ? value : (selected ?? null);
    const dateMask =
        dateFormat === 'dd/MM/yyyy' ? (showTimeSelect ? DATE_TIME_MASK : DATE_MASK) : undefined;

    return (
        <div className="flex flex-col text-xs z-2">
            <DatePicker
                autoComplete={autoComplete}
                customInput={
                    <CustomInput
                        className={`w-full ${inputClasses}`}
                        clearable={isClearable && !disabled}
                        customMask={dateMask}
                        error={error}
                        errorDisplay={errorDisplay}
                        inputReadOnly={inputReadOnly}
                        inputRef={ref}
                        label={label}
                        name={name ?? ''}
                        onClear={() => onChange?.(null)}
                        required={required}
                    />
                }
                dateFormat={showTimeSelect ? `${dateFormat} HH:mm` : dateFormat}
                disabled={disabled}
                maxDate={maxDate}
                minDate={minDate}
                name={name}
                onChange={onChange}
                placeholderText={placeholder}
                portalId="date-picker-portal"
                popperClassName="!z-[9999]"
                required={required}
                selected={finalValue}
                showTimeSelect={showTimeSelect}
                strictParsing={Boolean(dateMask)}
                showMonthDropdown
                showYearDropdown
                dropdownMode="select"
                locale={es}
                {...rest}
            />
            {errorDisplay === 'text' && error && (
                <Text custom className="text-sm mt-1 ml-1 text-error ">
                    {error}
                </Text>
            )}
        </div>
    );
};

export default DatePickerInput;
