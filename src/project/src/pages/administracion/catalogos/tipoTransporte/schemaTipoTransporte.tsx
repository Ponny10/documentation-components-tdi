import z from 'zod';

export const schemaTipoTransporte = z.object({
    clave: z.string().nonempty({ error: 'Campo requerido' }),
    descripcion: z.string().nonempty({ error: 'Campo requerido' }),
    comentario: z.string().optional(),    
});

export type _SchemaTipoTransporte = z.infer<typeof schemaTipoTransporte>;
