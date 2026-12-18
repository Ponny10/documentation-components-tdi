import z from 'zod';

export const schemaExploracion = z.object({
    clave: z.string().nonempty({ error: 'Campo requerido' }),
    descripcion: z.string().nonempty({ error: 'Campo requerido' }),
    tipoExploracionFk: z
        .preprocess(
            (value) => (value === '' ? undefined : Number(value)),
            z.number({ error: 'Ingrece valores númericos' }),
        )
        .nonoptional(),
    orden: z
        .preprocess(
            (value) => (value === '' ? undefined : Number(value)),
            z.number({ error: 'Ingrece valores númericos' }),
        )
        .nonoptional(),
    activa: z.boolean().nonoptional(),
});

export type _SchemaExploracion = z.infer<typeof schemaExploracion>;
