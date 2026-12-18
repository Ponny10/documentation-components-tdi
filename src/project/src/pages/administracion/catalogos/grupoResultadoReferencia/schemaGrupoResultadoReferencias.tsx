import z from 'zod';

export const schemaGrupoResultadoReferencias = z.object({
    descripcion: z.string().nonempty({ error: 'Campo requerido' }),
});

export type _SchemaGrupoResultadoReferencias = z.infer<typeof schemaGrupoResultadoReferencias>;
