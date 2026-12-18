import z from 'zod';

export const schemaPuesto = z.object({
    nombre: z.string().nonempty({ error: 'Campo requerido' }),
    tecnico: z.boolean().optional(),
});

export type _SchemaPuesto = z.infer<typeof schemaPuesto>;
