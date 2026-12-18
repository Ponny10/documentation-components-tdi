import type React from 'react';

export type _VariantSelect = 'default' | 'custom';

export type _Option = {
    label: string;
    value: string | number;
};

export type _NativeSelectProps = Omit<
    React.SelectHTMLAttributes<HTMLSelectElement>,
    'onChange' | 'value' | 'defaultValue' | 'multiple' | 'size'
> & {
    options: _Option[];
    label?: string;
    classSelect?: string;
    varianteSelect?: _VariantSelect;
    error?: string;
    errorDisplay?: 'text' | 'tooltip';
    /** Legacy placeholder text, not an uncontrolled initial value. */
    defaultValue?: string;
    value?: string | number | null;
    onChange?: (value: string) => void;
};

export type _SelectProps = {
    allowClear?: boolean;
    className?: string;
    classSelect?: string;
    defaultValue?: string;
    disabled?: boolean;
    label?: string;
    loading?: boolean;
    name?: string;
    onChange?: (value: string | number | boolean | null) => void;
    onClear?: () => void;
    onOpen?: () => void;
    onSearch?: (value: string) => void;
    onScrollEnd?: () => void;
    options: _Option[];
    placeholder?: string;
    ref?: React.Ref<HTMLInputElement>;
    remoteSearch?: boolean;
    type?: string;
    value?: string | number;
    varianteSelect?: _VariantSelect;
    width?: number | string;
    leftIcon?: React.ReactNode;
    required?: boolean;
    error?: string;
    errorDisplay?: 'text' | 'tooltip';
    onKeyDown?: React.KeyboardEventHandler<HTMLSelectElement>;
};
