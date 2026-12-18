import type { _RadioButtonProps } from '../../models/components/radioButton';

export const RadioButton = ({
    label,
    value = '',
    checked,
    onChange,
    name,
    className,
    disabled = false,
}: _RadioButtonProps) => {
    return (
        <label
            className={`relative inline-flex items-center space-x-2 ${disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'}`}>
            <input
                type="radio"
                value={value}
                checked={checked}
                disabled={disabled}
                onChange={() => onChange(value)}
                name={name}
                className="peer sr-only"
            />
            <div
                aria-hidden="true"
                className={`grid shrink-0 place-items-center w-4 h-4 rounded-full border-2 transition-colors duration-300 peer-focus-visible:ring-2 peer-focus-visible:ring-primary peer-focus-visible:ring-offset-2 ${className ?? ''} ${
                    checked ? 'border-base-700' : 'border-base-350'
                }`}>
                <div
                    className={`w-2 h-2 rounded-full transition-opacity duration-200 ${
                        checked ? ' bg-base-700 border-2 border-base-50' : 'opacity-0'
                    }`}
                />
            </div>
            <span className="text-gray-700">{label}</span>
        </label>
    );
};
