import z from 'zod';

export const schemaTipoUsoTerapeutico = z.object({
    clave: z.string().nonempty({ error: 'Campo requerido' }),
    descripcion: z.string().nonempty({ error: 'Campo requerido' }),
});

export type _SchemaTipoUsoTerapeutico = z.infer<typeof schemaTipoUsoTerapeutico>;
