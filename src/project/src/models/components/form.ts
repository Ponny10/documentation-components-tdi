import type { ComponentType } from 'react';
import type {
    FieldValues,
    SubmitErrorHandler,
    SubmitHandler,
    UseFormReturn,
} from 'react-hook-form';

export interface _BaseFieldProps {
    name: string;
    label?: string;
    placeholder?: string;
    disabled?: boolean;
    className?: string;
    required?: boolean;
    success?: boolean;
}

export type _FormFieldProps<P> = {
    className?: string;
    component: ComponentType<P>;
    label?: string;
    name: string;
} & Omit<P, 'name' | 'label' | 'error'>;

export interface _FormProps<
    TFormValues extends FieldValues,
    TSubmitValues = TFormValues,
    TContext = unknown,
> {
    children: React.ReactNode;
    className?: string;
    methods: UseFormReturn<TFormValues, TContext, TSubmitValues>;
    onSubmit: SubmitHandler<TSubmitValues>;
    onError?: SubmitErrorHandler<TFormValues>;
    showFieldErrors?: boolean;
}
