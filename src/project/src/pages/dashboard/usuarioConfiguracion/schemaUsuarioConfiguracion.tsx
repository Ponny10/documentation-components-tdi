import z from 'zod';

import { requiredNumber } from 'src/utils/constants';

export const schemaUsuarioConfiguracion = z.object({
    perfilFk: requiredNumber,
    activo: z.boolean({ error: 'Campo requerido' }),
});

export type _SchemaUsuarioConfiguracion = z.infer<typeof schemaUsuarioConfiguracion>;
