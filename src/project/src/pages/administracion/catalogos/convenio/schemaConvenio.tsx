import z from 'zod';

export const schemaConvenio = z.object({
    clave: z.string().nonempty({ error: 'Campo requerido' }),
    descripcion: z.string().nonempty({ error: 'Campo requerido' }),
});

export type _SchemaConvenio = z.infer<typeof schemaConvenio>;
