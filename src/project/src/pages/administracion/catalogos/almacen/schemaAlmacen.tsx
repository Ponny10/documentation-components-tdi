import z from 'zod';

export const schemaAlmacen = z.object({
    activo: z.boolean().optional(),
    clave: z.string().nonempty({ error: 'Campo requerido' }),
    descripcion: z.string().nonempty({ error: 'Campo requerido' }),
    ubicacion: z.string().nonempty({ error: 'Campo requerido' }),
});

export type _SchemaAlmacen = z.infer<typeof schemaAlmacen>;
