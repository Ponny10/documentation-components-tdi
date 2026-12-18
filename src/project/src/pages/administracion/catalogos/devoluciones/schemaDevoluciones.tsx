import z from 'zod';

export const schemaDevoluciones = z.object({
    clave: z.string().nonempty({ error: 'Campo requerido' }),
    descripcion: z.string().nonempty({ error: 'Campo requerido' }),
});

export type _SchemaDevoluciones = z.infer<typeof schemaDevoluciones>;
