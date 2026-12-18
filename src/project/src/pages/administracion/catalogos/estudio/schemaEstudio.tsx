import z from 'zod';

export const schemaEstudio = z.object({
    clave: z.string().nonempty({ error: 'Campo requerido' }),
    descripcion: z.string().nonempty({ error: 'Campo requerido' }),
    claveCpim: z.string().optional(),
    claveLoinc: z.string().optional(),
    seccionFk: z.preprocess(
        (value: number): number | undefined => (value === undefined ? undefined : value),
        z.number({ error: 'Campo requerido' }),
    ),
    indicacionFk: z.preprocess(
        (value: number): number | undefined => (value === undefined ? undefined : value),
        z.number({ error: 'Campo requerido' }),
    ),
    claveIntegradorFk: z.preprocess(
        (value: number): number | undefined => (value === undefined ? undefined : value),
        z.number({ error: 'Campo requerido' }),
    ),
    noVersion: z
        .preprocess(
            (value: number): number | undefined => (value === undefined ? undefined : value),
            z.number({ error: 'Ingrese valores númericos' }),
        )
        .optional(),
});
export type _SchemaEstudio = z.infer<typeof schemaEstudio>;
