import { FormProvider } from 'react-hook-form';
import type { FieldValues } from 'react-hook-form';

import type { _FormProps } from 'models/components/form';
import { FormFieldErrorContext } from './FormFieldErrorContext';

function Form<
    TFormValues extends FieldValues,
    TSubmitValues = TFormValues,
    TContext = unknown,
>({
    children,
    className = '',
    onSubmit,
    onError,
    methods,
    showFieldErrors = true,
}: _FormProps<TFormValues, TSubmitValues, TContext>) {
    return (
        <FormFieldErrorContext.Provider value={showFieldErrors}>
            <FormProvider<TFormValues, TContext, TSubmitValues> {...methods}>
                <form
                    noValidate
                    onSubmit={methods.handleSubmit(onSubmit, onError)}
                    className={`grid gap-2 ${className}`.trim()}>
                    {children}
                </form>
            </FormProvider>
        </FormFieldErrorContext.Provider>
    );
}

export default Form;
