import z from 'zod';

export const schemaSeccion = z.object({
    clave: z.string().nonempty({ error: 'Campo requerido' }),
    descripcion:z.string().nonempty({error: 'Campo requerido'}),
});

export type _SchemaSeccion = z.infer<typeof schemaSeccion>;
