export type _MultiSelectOption = {
    label: string;
    value: string;
};

export type _MultiSelectDropdownProps = {
    options: _MultiSelectOption[];
    onSelect: (values: string[]) => void;
    ariaLabel?: string;
    allowClear?: boolean;
    disabled?: boolean;
    error?: string;
    label?: string;
    name?: string;
    onClear?: () => void;
    onOpen?: () => void;
    placeholder?: string;
    required?: boolean;
    value?: (string | number)[] | null;
    className?: string;
    width?: number | string;
    selectedLabel?: (count: number) => string;
    showSelectAll?: boolean;
    selectAllLabel?: string;
};
