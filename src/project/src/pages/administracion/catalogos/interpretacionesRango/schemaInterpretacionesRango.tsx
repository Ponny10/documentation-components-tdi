import z from 'zod';

export const schemaInterpretacionesRango = z.object({
    reglaInterpretacionFk: z.coerce.number({ error: 'Campo requerido' }),
    valorMinimoReferencia: z.coerce.number({ error: 'Campo requerido' }),
    valorMaximoReferencia: z.coerce.number({ error: 'Campo requerido' }),
    valorMinimoGrisReferencia: z.coerce.number({ error: 'Campo requerido' }),
    valorMaximoGrisReferencia: z.coerce.number({ error: 'Campo requerido' }),
});

export type _InterpretacionesRangoFormInput = z.input<typeof schemaInterpretacionesRango>;

export type _InterpretacionesRangoFormOutput = z.output<typeof schemaInterpretacionesRango>;

export type _SchemaInterpretacionesRango = z.infer<typeof schemaInterpretacionesRango>;
