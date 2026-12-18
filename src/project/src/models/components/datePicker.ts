import type { Ref } from 'react';
import type { DatePickerProps } from 'react-datepicker';
import type { _InputProps } from './input';

// The wrapper uses a single date and separate month/year dropdowns.
type _SingleDatePickerProps = Extract<
    DatePickerProps,
    { selectsRange?: never; selectsMultiple?: never; showMonthYearDropdown?: never }
>;

export type _DatePickerInputProps = Omit<
    _SingleDatePickerProps,
    'value' | 'onChange' | 'name' | 'dateFormat' | 'customInput' | 'customInputRef'
> & {
    dateFormat?: string;
    error?: string;
    inputReadOnly?: boolean;
    label?: string;
    errorDisplay?: 'text' | 'tooltip';
    name: string;
    onChange?: (date: Date | null) => void;
    placeholder?: string;
    ref?: Ref<HTMLInputElement>;
    success?: boolean;
    value?: Date | null;
};

export type _DatePickerCustomInputProps = Omit<_InputProps, 'ref' | 'type' | 'rightIcon'> & {
    clearable: boolean;
    inputReadOnly?: boolean;
    inputRef?: Ref<HTMLInputElement>;
    onClear: () => void;
};
