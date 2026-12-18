import { z } from 'zod';

const requiredSelect = z.union([z.number().min(1, 'Campo requerido'), z.literal('')]).refine(
    (value) => value !== '',
    'Campo requerido',
);

export const egresoExternoPuestoSangradoSchema = z.object({
    envia: z.string().min(1, 'Campo requerido'),
    unidadMedicaOrigenLabel: z.string().min(1, 'Campo requerido'),
    unidadMedicaDestinoFk: requiredSelect,
    observaciones: z.string().optional(),
    detalles: z
        .array(
            z.object({
                bolsaFk: z.number().min(1, 'Debe seleccionar una unidad'),
                fragmentacionFk: z.number().nullish(),
                motivoSalidaFk: requiredSelect,
                motivoSalida: z.string().nullish(),
                temperatura: z
                    .string()
                    .optional()
                    .refine((value) => !value || !Number.isNaN(Number(value)), {
                        message: 'Temperatura inválida',
                    }),
                unidad: z.string(),
                unidadMx: z.string().nullish(),
                componente: z.string(),
                donador: z.string(),
                volumen: z.string().optional(),
                grupoSanguineoFk: z.number().nullish(),
                grupoSanguineo: z.string().nullish(),
                grupoRhFk: z.number().nullish(),
                grupoRh: z.string().nullish(),
                fechaCaducidad: z.string().nullish(),
                fechaExtraccion: z.string().nullish(),
                fechaRegistro: z.string().optional(),
                reactivo: z.string().nullish(),
            }),
        )
        .min(1, 'Debe agregar al menos una unidad de sangre total'),
});

export type _EgresoExternoPuestoSangradoSchema = z.infer<
    typeof egresoExternoPuestoSangradoSchema
>;

export type _EgresoExternoPuestoSangradoSchemaInput = z.input<
    typeof egresoExternoPuestoSangradoSchema
>;
