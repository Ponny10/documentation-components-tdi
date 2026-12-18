import z from 'zod';

export const schemaUnidadMedida = z.object({
    simbolo: z.string().nonempty({ error: 'Campo requerido' }),
    descripcion: z.string().nonempty({ error: 'Campo requerido' }),
    clave: z.string().nonempty({ error: 'Campo requerido' })
});

export type _SchemaUnidadMedida = z.infer<typeof schemaUnidadMedida>;
