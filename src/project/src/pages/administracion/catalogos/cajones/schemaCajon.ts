import z from 'zod';

export const schemaCajon = z.object({
    clave: z.string().trim().min(1, 'Campo requerido'),
    descripcion: z.string().trim().optional(),
});

export type _SchemaCajon = z.infer<typeof schemaCajon>;
