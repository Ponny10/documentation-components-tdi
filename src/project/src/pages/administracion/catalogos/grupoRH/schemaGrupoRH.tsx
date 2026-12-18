import z from 'zod';

export const schemaGrupoRH = z.object({
    clave: z.string().nonempty({ error: 'Campo requerido' }),
    descripcion: z.string().nonempty({ error: 'Campo requerido' }),
});

export type _SchemaGrupoRH = z.infer<typeof schemaGrupoRH>;
