import z from 'zod';

import { optionalNumber, requiredNumber } from 'src/utils/constants';

export const schemaMunicipio = z.object({
    clave: z.string().nonempty({ error: 'Campo requerido' }),
    nombre: z.string().nonempty({ error: 'Campo requerido' }),
    paisFk: optionalNumber,
    estadoFk: requiredNumber,
});

export type _SchemaMunicipio = z.infer<typeof schemaMunicipio>;
