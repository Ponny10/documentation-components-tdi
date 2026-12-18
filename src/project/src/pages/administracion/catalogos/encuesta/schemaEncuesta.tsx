import z from 'zod';

export const schemaEncuesta = z.object({
    nombre: z.string().nonempty({ error: 'Campo requerido' }),
    descripcion: z.string().nonempty({ error: 'Campo requerido' }),
});

export type _SchemaEncuesta = z.infer<typeof schemaEncuesta>;
