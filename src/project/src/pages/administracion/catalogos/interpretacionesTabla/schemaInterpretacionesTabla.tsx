import z from 'zod';

export const schemaInterpretacionesTabla = z.object({
    reglaInterpretacionFk: z.coerce.number({ error: 'Campo requerido' }),
    valorTablaReferencia: z
        .string({ error: 'Campo requerido' })
        .min(1, { message: 'Campo requerido' }),
});

export type _InterpretacionesTablaFormInput = z.input<typeof schemaInterpretacionesTabla>;

export type _InterpretacionesTablaFormOutput = z.output<typeof schemaInterpretacionesTabla>;

export type _SchemaInterpretacionesTabla = z.infer<typeof schemaInterpretacionesTabla>;
