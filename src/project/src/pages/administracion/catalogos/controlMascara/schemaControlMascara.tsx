import z from 'zod';

export const schemaControlMascara = z.object({
    clave: z.string().nonempty({ error: 'Campo requerido' }),
    valor: z.string().nonempty({ error: 'Campo requerido' }),
});

export type _SchemaControlMascara = z.infer<typeof schemaControlMascara>;
