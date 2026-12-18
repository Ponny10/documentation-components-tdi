import z from 'zod';

import { requiredNumber } from 'src/utils/constants';

export const schemaIrradiacionProceso = z.object({
    procedimientoFk: requiredNumber,
    revertirProceso: z.boolean(),
    unidad: z.string().trim().min(1, 'Campo requerido'),
});

export type _SchemaIrradiacionProceso = z.infer<typeof schemaIrradiacionProceso>;
