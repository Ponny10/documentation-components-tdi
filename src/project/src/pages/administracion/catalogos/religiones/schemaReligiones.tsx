import z from 'zod';

export const schemaReligion = z.object({
    clave: z.string().nonempty({ error: 'Campo requerido' }),
    claveCpim: z.string().optional(),
    claveLoinc: z.string().optional(),
    descripcion: z.string().nonempty({ error: 'Campo requerido' }),
});

export type _SchemaReligion = z.infer<typeof schemaReligion>;
