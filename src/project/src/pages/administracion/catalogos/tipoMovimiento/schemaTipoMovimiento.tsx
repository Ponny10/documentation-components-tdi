import z from 'zod';

export const schemaTipoMovimiento = z.object({
    activo: z.boolean(),
    clave: z.string().nonempty({ error: 'Campo requerido' }),
    descripcion: z.string().nonempty({ error: 'Campo requerido' }),
    entrada: z.boolean(),
});

export type _SchemaTipoMovimiento = z.infer<typeof schemaTipoMovimiento>;
