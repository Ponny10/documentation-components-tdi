import z from 'zod';

export const schemaPosicion = z.object({
    clave: z.string().trim().min(1, 'Campo requerido'),
    descripcion: z.string().trim().optional(),
});

export type _SchemaPosicion = z.infer<typeof schemaPosicion>;
