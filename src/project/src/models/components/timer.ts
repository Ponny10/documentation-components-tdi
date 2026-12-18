import type { Ref } from 'react';

import type { DatePickerProps } from 'react-datepicker';

import type { _InputProps } from './input';

export type _ShowTimeOnlyProps = Pick<
    DatePickerProps,
    'id' | 'required' | 'onBlur' | 'onFocus' | 'onKeyDown'
> & {
    className?: string;
    dateFormat?: string;
    disabled?: boolean;
    isClearable?: boolean;
    label?: string;
    name?: string;
    onChange?: (date: Date | null) => void;
    placeholderText?: string;
    ref?: Ref<HTMLInputElement>;
    timeCaption?: string;
    timeIntervals?: number;
    value?: Date | null;
    error?: string;
};

export type _TimeInputProps = Omit<_InputProps, 'ref' | 'rightIcon'> & {
    clearable: boolean;
    inputRef?: Ref<HTMLInputElement>;
    onClear: () => void;
};
