import { useEffect, useRef, type CSSProperties } from 'react';

import { Text } from '../Text';

export type CheckboxProps = Omit<
    React.InputHTMLAttributes<HTMLInputElement>,
    'onChange' | 'value' | 'type' | 'ref' | 'name'
> & {
    className?: string;
    indeterminate?: boolean;
    label?: string;
    labelClassName?: string;
    name: string;
    onChange?: (value: boolean) => void;
    ref?: React.Ref<HTMLInputElement>;
    styles?: CSSProperties;
};

const Checkbox = ({
    checked = false,
    className = '',
    disabled,
    indeterminate = false,
    labelClassName = 'text-base-700',
    label,
    name,
    onChange,
    ref,
    styles,
    ...rest
}: CheckboxProps) => {
    const internalRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (internalRef.current) {
            internalRef.current.indeterminate = indeterminate;
        }
    }, [indeterminate]);

    return (
        <label
            className={`inline-flex items-center gap-2 cursor-pointer ${disabled ? 'cursor-not-allowed' : ''} ${className}`}>
            <input
                {...rest}
                ref={(el) => {
                    (internalRef as React.RefObject<HTMLInputElement | null>).current = el;
                    if (typeof ref === 'function') ref(el);
                    else if (ref) (ref as React.RefObject<HTMLInputElement | null>).current = el;
                }}
                checked={checked ?? false}
                className={`accent-base-700 w-auto ${disabled ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer'}`}
                disabled={disabled}
                name={name}
                onChange={(e) => !disabled && onChange?.(e.target.checked)}
                style={styles}
                type="checkbox"
            />
            {label && <Text text={label} custom className={`text-sm ${labelClassName}`} />}
        </label>
    );
};

Checkbox.displayName = 'Checkbox';
export default Checkbox;
