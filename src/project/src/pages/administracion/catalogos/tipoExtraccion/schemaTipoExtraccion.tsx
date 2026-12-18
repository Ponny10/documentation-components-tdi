import z from 'zod';

export const schemaTipoExtraccion = z.object({
    clave: z.string().nonempty({ error: 'Campo requerido' }),
    descripcion: z.string().nonempty({ error: 'Campo requerido' }),
    serologiaPrevia: z.boolean().optional(),
    confirmarBolsa: z.boolean().optional(),
    cantidadAñoMasculino: z.preprocess(
        (value: number): number | undefined => (value === undefined ? undefined : Number(value)),
        z.number({ error: 'Ingrese valores númericos' }),
    ),
    cantidadAñoFemenino: z.preprocess(
        (value: number): number | undefined => (value === undefined ? undefined : Number(value)),
        z.number({ error: 'Ingrese valores númericos' }),
    ),
});

export type _SchemaTipoExtraccion = z.infer<typeof schemaTipoExtraccion>;
