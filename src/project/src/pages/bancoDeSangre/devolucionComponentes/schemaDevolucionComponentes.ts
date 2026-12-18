import { z } from 'zod';

export const schemaDevolucionComponentes = z.object({
    clave: z.string().min(1, 'Campo requerido'),
    unidadFk: z.number(),
    usuarioRecibeFk: z.number(),
    observaciones: z.string('Campo requerido').max(1024, 'Máximo 1024 caracteres').optional(),
    detalles: z
        .array(
            z.object({
                componenteFk: z.number('Campo requerido'),
                fragmentacionFk: z.number('Campo requerido'),
                motivoDevolucionFk: z.number('Campo requerido'),
                solicitudFk: z.number('Campo requerido'),
                transfusionFk: z.number('Campo requerido'),
            }),
        )
        .min(1, 'Debe agregar al menos un componente'),
});

export type _SchemaDevolucionComponentes = z.infer<typeof schemaDevolucionComponentes>;
