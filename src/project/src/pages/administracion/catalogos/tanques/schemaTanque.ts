import z from 'zod';

export const schemaTanque = z.object({
    activo: z.boolean(),
    clave: z.string().trim().min(1, 'Campo requerido'),
    descripcion: z.string().trim().min(1, 'Campo requerido'),
});

export type _SchemaTanque = z.infer<typeof schemaTanque>;
