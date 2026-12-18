import z from 'zod';

export const schemaDelegacion = z.object({
    clave: z.string().nonempty({ error: 'Campo requerido' }),
    prei: z.string().nonempty({ error: 'Campo requerido' }),
    descripcion: z.string().nonempty({ error: 'Campo requerido' }),
});

export type _SchemaDelegacion = z.infer<typeof schemaDelegacion>;
