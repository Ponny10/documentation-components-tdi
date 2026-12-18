import z from 'zod';

export const schemaGrupoSanguineo = z.object({
    clave: z.string().nonempty({ error: 'Campo requerido' }),
    descripcion: z.string().nonempty({ error: 'Campo requerido' }),
});

export type _SchemaGrupoSanguineo = z.infer<typeof schemaGrupoSanguineo>;
