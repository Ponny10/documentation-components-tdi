import z from 'zod';

export const schemaEscolaridades = z.object({
    clave: z.string().nonempty({ error: 'Campo requerido' }),
    descripcion: z.string().nonempty({ error: 'Campo requerido' }),
});

export type _SchemaEscolaridades = z.infer<typeof schemaEscolaridades>;
