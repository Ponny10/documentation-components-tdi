import z from 'zod';

export const schemaInterpretacionesTexto = z.object({
    reglaInterpretacionFk: z.coerce.number({ error: 'Campo requerido' }),
    valorTextoReferencia: z
        .string({ error: 'Campo requerido' })
        .min(1, { message: 'Campo requerido' }),
});

export type _InterpretacionesTextoFormInput = z.input<typeof schemaInterpretacionesTexto>;

export type _InterpretacionesTextoFormOutput = z.output<typeof schemaInterpretacionesTexto>;

export type _SchemaInterpretacionesTexto = z.infer<typeof schemaInterpretacionesTexto>;
