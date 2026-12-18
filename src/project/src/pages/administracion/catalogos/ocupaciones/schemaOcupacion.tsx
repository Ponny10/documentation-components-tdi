import z from 'zod';

export const schemaOcupacion = z.object({
    clave: z.string().nonempty({ error: 'Campo requerido' }),
    descripcion: z.string().nonempty({ error: 'Campo requerido' }),
});

export type _SchemaOcupacion = z.infer<typeof schemaOcupacion>;
