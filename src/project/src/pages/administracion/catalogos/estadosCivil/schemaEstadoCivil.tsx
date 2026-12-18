import z from 'zod';

export const schemaEstadoCivil = z.object({
    clave: z.string().nonempty({ error: 'Campo requerido' }),
    descripcion: z.string().nonempty({ error: 'Campo requerido' }),
});

export type _SchemaEstadoCivil = z.infer<typeof schemaEstadoCivil>;
