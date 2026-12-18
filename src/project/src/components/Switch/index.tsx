import { useId } from 'react';

import Button from '../Button';
import { Text } from '../Text';
import type { _SwitchProps } from '../../models/components/switch';

export const Switch = ({
    enabled = false,
    disabled = false,
    ariaLabel,
    label,
    onChange,
    className = '',
    styles,
}: _SwitchProps) => {
    const id = useId();
    const stylesDefault = `!flex !h-6 !w-12 !shrink-0 !items-center !justify-start !rounded-full !border-0 !px-0 !py-0 !shadow-none !active:scale-100 transition-colors duration-200 motion-reduce:transition-none ${
        enabled ? '!bg-primary' : '!bg-gray-300'
    }`;

    return (
        <div className="flex flex-row items-center gap-2">
            {label && (
                <label htmlFor={id}>
                    <Text text={label} type="span" />
                </label>
            )}
            <Button
                id={id}
                type="button"
                role="switch"
                aria-checked={enabled}
                aria-label={ariaLabel ?? label ?? 'Activar opción'}
                disabled={disabled}
                onClick={() => onChange?.(!enabled)}
                className={`${stylesDefault} ${className}`}
                typeButton="switch"
                style={styles}>
                <span
                    aria-hidden="true"
                    className={`pointer-events-none inline-block h-5 w-5 shrink-0 transform rounded-full bg-white shadow-sm transition-transform duration-200 motion-reduce:transition-none ${
                        enabled ? 'translate-x-6' : 'translate-x-1'
                    }`}
                />
            </Button>
        </div>
    );
};
