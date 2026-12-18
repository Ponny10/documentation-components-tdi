import z from 'zod';

export const schemaMascara = z.object({
    clave: z.string().nonempty({ error: 'Campo requerido' }),
    descripcion: z.string().nonempty({ error: 'Campo requerido' }),
    longitud: z.coerce.number().int().min(1, { error: 'Debe ser mayor a 0' }),
});

export type _SchemaMascara = z.infer<typeof schemaMascara>;
