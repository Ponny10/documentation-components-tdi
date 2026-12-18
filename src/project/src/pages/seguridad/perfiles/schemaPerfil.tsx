import z from 'zod';

export const schemaPerfil = z.object({
    clave: z.string().nonempty({ error: 'Campo requerido' }),
    descripcion: z.string().nonempty({ error: 'Campo requerido' }),
});

export type _SchemaPerfil = z.infer<typeof schemaPerfil>;
