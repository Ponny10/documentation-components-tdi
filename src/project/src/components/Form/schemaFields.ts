import { createContext, useContext } from 'react';
import type { ZodType } from 'zod';

export const getSchemaFieldPresentation = (
    shape: Readonly<Record<string, ZodType | undefined>>,
    name: string,
    values?: unknown,
) => {
    const field = shape[name];
    const { visibleWhen, required, requiredWhen } = field?.meta() ?? {};

    return {
        visible:
            field !== undefined &&
            (typeof visibleWhen !== 'function' || visibleWhen(values) === true),
        required:
            required === true ||
            (typeof requiredWhen === 'function' && requiredWhen(values) === true),
    };
};

type FieldPresentation = (name: string) => ReturnType<typeof getSchemaFieldPresentation>;

export const SchemaFieldsContext = createContext<FieldPresentation | null>(null);
export const useSchemaFieldPresentation = () => useContext(SchemaFieldsContext);
