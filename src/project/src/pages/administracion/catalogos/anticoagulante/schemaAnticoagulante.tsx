import z from 'zod';

export const schemaAnticoagulante = z.object({
    clave: z.string().nonempty({ error: 'Campo requerido' }),
    descripcion: z.string().nonempty({ error: 'Campo requerido' }),
    dias: z.preprocess(
        (value: number) => (value === 0 ? 0 : Number(value)),
        z.number({ error: 'Ingrece valores númericos' }),
    ),
});

export type _SchemaAnticoagulante = z.infer<typeof schemaAnticoagulante>;
