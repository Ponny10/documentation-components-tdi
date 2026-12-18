export type _DropdownOption = { label: string; value: string };
export type _DropdownAdapter<T> = (data: T[]) => _DropdownOption[];

export type _DropdownMenuProps = {
    options: _DropdownOption[];
    onSelect: (value: string) => void;
    ariaLabel?: string;
    /** When omitted the trigger renders as icon-only */
    placeholder?: string;
    /**
     * Controlled value. Pass the FK/id from your backend response.
     * If undefined, null, 0 or empty string the component shows unselected.
     */
    value?: string | number | null;
    /** Extra classes applied to the outer wrapper div (e.g. flex basis, width constraints).
     *  For trigger-specific styles (e.g. border highlight when selected) pass Tailwind classes here too — they will cascade to the button via the wrapper. */
    className?: string;
};
