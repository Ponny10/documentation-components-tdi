import z from 'zod';

import { requiredNumber } from 'src/utils/constants';

export const schemaRack = z.object({
    clave: z.string().trim().min(1, 'Campo requerido'),
    tanqueFk: requiredNumber,
    cajonFk: requiredNumber,
});

export type _SchemaRack = z.infer<typeof schemaRack>;
