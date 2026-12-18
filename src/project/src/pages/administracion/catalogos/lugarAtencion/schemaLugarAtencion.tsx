import z from 'zod';

export const schemaLugarAtencion = z.object({
    clave: z.string().nonempty({ error: 'Campo requerido' }),
    descripcion: z.string().nonempty({ error: 'Campo requerido' }),
});

export type _SchemaLugarAtencion = z.infer<typeof schemaLugarAtencion>;
