import z from 'zod';

export const schemaDedo = z.object({
    descripcion: z.string().nonempty({ error: 'Campo requerido' }),
});

export type _SchemaDedo = z.infer<typeof schemaDedo>;
