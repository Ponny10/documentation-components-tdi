import { z } from 'zod';

import { requiredNumber } from 'src/utils/constants';

export const schemaEquipoLISAnalito = z.object({
    analitoFk: requiredNumber,
    enviarAnalizador: z.boolean({ error: 'Campo requerido' }),
    equipoAnalito: z.string().nonempty({ message: 'Campo requerido' }),
    equipoLISFk: requiredNumber,
    equipoMuestra: z.string().nonempty({ message: 'Campo requerido' }),
});

export type _SchemaEquipoLISAnalito = z.infer<typeof schemaEquipoLISAnalito>;
