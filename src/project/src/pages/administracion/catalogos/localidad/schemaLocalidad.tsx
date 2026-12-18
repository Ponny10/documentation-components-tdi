import z from 'zod';

import { requiredNumber } from 'src/utils/constants';

export const schemaLocalidad = z.object({
    clave: z.string().nonempty({ error: 'Campo requerido' }),
    nombre: z.string().nonempty({ error: 'Campo requerido' }),
    municipioFk: requiredNumber,
});

export type _SchemaLocalidad = z.infer<typeof schemaLocalidad>;
