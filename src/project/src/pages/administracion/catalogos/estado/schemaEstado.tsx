import z from 'zod';

import { requiredNumber } from 'src/utils/constants';

export const schemaEstado = z.object({
    clave: z.string().nonempty({ error: 'Campo requerido' }),
    nombre: z.string().nonempty({ error: 'Campo requerido' }),
    paisFk: requiredNumber,
});

export type _SchemaEstado = z.infer<typeof schemaEstado>;
