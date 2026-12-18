import z from 'zod';

export const schemaConfiguracion = z.object({
    valor: z.string().nonempty({ error: 'Campo requerido' }).max(128, {
        error: 'El valor no debe exceder 128 caracteres',
    }),
});

export type _SchemaConfiguracion = z.infer<typeof schemaConfiguracion>;
