import z from 'zod';

export const schemaReglasInterpretaciones = z.object({
    analitoFk: z.coerce.number({ error: 'Campo requerido' }),
    sexoFk: z.coerce.number({ error: 'Campo requerido' }),
    tipoEdadMedidaFk: z.coerce.number({ error: 'Campo requerido' }),
    tipoMetodoInterpretacionesFk: z.coerce.number({ error: 'Campo requerido' }),
    edadMaxima: z.coerce.number({ error: 'Campo requerido' }),
});

export type _ReglasInterpretacionesFormInput = z.input<typeof schemaReglasInterpretaciones>;

export type _ReglasInterpretacionesFormOutput = z.output<typeof schemaReglasInterpretaciones>;

export type _SchemaReglasInterpretaciones = z.infer<typeof schemaReglasInterpretaciones>;
