import { useContext, type Ref } from 'react';
import { useController, useFormContext } from 'react-hook-form';
import { useMergeRefs } from '@floating-ui/react';

import type { _FormFieldProps } from 'src/models/components/form';
import { FormFieldErrorContext } from './FormFieldErrorContext';

export const FormField = <P,>({
    className = '',
    component: Component,
    name,
    ...rest
}: _FormFieldProps<P>) => {
    const { control } = useFormContext();
    const { field, fieldState } = useController({ control, name });
    const externalRef = (rest as { ref?: Ref<unknown> }).ref;
    const mergedRef = useMergeRefs([field.ref, externalRef]);
    const showFieldErrors = useContext(FormFieldErrorContext);
    const isCheckbox = Component.displayName === 'Checkbox' || Component.name === 'Checkbox';
    return (
        <div className={`${isCheckbox ? 'flex items-center w-auto' : className.trim()}`}>
            <div>
                <Component
                    {...(rest as P)}
                    {...field}
                    ref={mergedRef}
                    error={showFieldErrors ? fieldState.error?.message : undefined}
                    className={` ${(rest as { className?: string }).className || ''}`}
                    {...(isCheckbox && {
                        checked: !!field.value,
                        onChange: (val: boolean) => field.onChange(val),
                    })}
                />
            </div>
        </div>
    );
};
