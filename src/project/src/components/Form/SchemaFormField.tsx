import type { ComponentProps } from 'react';
import type { _FormFieldProps } from 'models/components/form';
import { FormField } from './FormField';
import { SchemaFieldsContext, useSchemaFieldPresentation } from './schemaFields';

export const SchemaFieldsProvider = (props: ComponentProps<typeof SchemaFieldsContext.Provider>) => (
    <SchemaFieldsContext.Provider {...props} />
);

export const SchemaFormField = <P,>(props: _FormFieldProps<P>) => {
    const presentation = useSchemaFieldPresentation()?.(props.name);
    if (!presentation?.visible) return null;

    return <FormField<P> {...props} required={presentation.required} />;
};
