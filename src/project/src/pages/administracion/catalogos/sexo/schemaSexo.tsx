import z from 'zod';

export const schemaSexo = z.object({
    clave: z.string().nonempty({ error: 'Campo requerido' }),
    descripcion: z.string().nonempty({ error: 'Campo requerido' }),
});

export type _SchemaSexo = z.infer<typeof schemaSexo>;
