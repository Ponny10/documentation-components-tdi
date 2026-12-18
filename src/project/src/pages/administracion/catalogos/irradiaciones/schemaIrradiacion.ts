import z from 'zod';

import { requiredNumber } from 'src/utils/constants';

export const schemaIrradiacion = z.object({
    clave: z.string().trim().min(1, 'Campo requerido'),
    descripcion: z.string().trim().min(1, 'Campo requerido'),
    numeroDias: requiredNumber,
});

export type _SchemaIrradiacion = z.infer<typeof schemaIrradiacion>;
