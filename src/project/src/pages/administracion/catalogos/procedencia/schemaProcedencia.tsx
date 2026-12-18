import z from 'zod';

export const schemaProcedencia = z.object({
    clave: z.string().nonempty({ error: 'Campo requerido' }),
    claveCpim: z.string().optional(),
    claveLoinc: z.string().optional(),
    descripcion: z.string().nonempty({ error: 'Campo requerido' }),
});

export type _SchemaProcedencia = z.infer<typeof schemaProcedencia>;
