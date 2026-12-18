import z from 'zod';

export const schemaPais = z.object({
    clave: z.string().nonempty({ error: 'Campo requerido' }),
    nombre: z.string().nonempty({ error: 'Campo requerido' }),
});

export type _SchemaPais = z.infer<typeof schemaPais>;
