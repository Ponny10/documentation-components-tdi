import z from 'zod';

export const schemaEncuestaSeccion = z.object({
    descripcion: z.string().nonempty({ error: 'Campo requerido' }),
    orden: z.coerce.number({ error: 'Ingrese valores numéricos' }),
    encuestaFk: z.coerce.number({ error: 'Ingrese valores numéricos' }),
    sexoFk: z.coerce.number({ error: 'Ingrese valores numéricos' }).nullable(),
});

export type _SchemaEncuestaSeccion = z.infer<typeof schemaEncuestaSeccion>;
