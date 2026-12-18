// schemas/bancoDeSangre/agregarBolsaSchema.ts
import { z } from 'zod';

export const agregarBolsaSchema = z.object({
    folioBolsa: z.string().min(1, 'Requerido'),
    folioProducto: z.string().min(1, 'Requerido'),
    fechaCaducidad: z
        .string()
        .min(1, 'Requerido')
        .refine((val) => new Date(val) > new Date(), {
            message: 'La fecha debe ser posterior a hoy',
        }),
});

export type AgregarBolsaFormValues = z.infer<typeof agregarBolsaSchema>;
