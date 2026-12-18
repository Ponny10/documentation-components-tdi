import z from 'zod';

import { requiredSelect } from 'src/utils/constants';

export const egresoExternoSchema = z.object({
    bolsa: z.string({ error: 'Campo requerido' }).trim().min(1, 'Campo requerido'),
    unidadMedicaDestinoFk: requiredSelect('Seleccione una unidad médica destino'),
    tipoEnvioFk: requiredSelect('Seleccione un tipo de envío'),
    tipoTransporteFk: requiredSelect('Seleccione un tipo de transporte'),
    transporteNombre: z.string({ error: 'Campo requerido' }).trim().min(1, 'Campo requerido'),
    motivo: z.string({ error: 'Campo requerido' }).trim().min(1, 'Campo requerido'),
    transporteComentario: z.string().nullable(),
    publico: z.boolean(),
});

export type _EgresoExternoSchema = z.infer<typeof egresoExternoSchema>;
