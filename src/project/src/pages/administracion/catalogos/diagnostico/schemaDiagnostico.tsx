import z from 'zod';

export const schemaDiagnostico = z.object({
    clave: z.string().nonempty({ error: 'Campo requerido' }),
    descripcion: z.string().nonempty({ error: 'Campo requerido' }),
});

export type _SchemaDiagnostico = z.infer<typeof schemaDiagnostico>;
