import z from 'zod';

export const schemaEspecialidades = z.object({
    clave: z.string().nonempty({ error: 'Campo requerido' }),
    descripcion: z.string().nonempty({ error: 'Campo requerido' }),
});

export type _SchemaEspecialidades = z.infer<typeof schemaEspecialidades>;
