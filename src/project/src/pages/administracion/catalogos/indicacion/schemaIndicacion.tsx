import z from 'zod';

export const schemaIndicacion = z.object({
    descripcion: z.string().nonempty({ error: 'Campo requerido' }),
});

export type _SchemaIndicacion = z.infer<typeof schemaIndicacion>;
