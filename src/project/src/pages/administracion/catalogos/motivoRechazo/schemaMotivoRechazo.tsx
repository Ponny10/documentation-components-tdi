import z from 'zod';

import { requiredNumber } from 'src/utils/constants';

export const schemaMotivoRechazo = z.object({
    clave: z.string().nonempty({ error: 'Campo requerido' }),
    descripcion: z.string().nonempty({ error: 'Campo requerido' }),
    tipoRechazoFk: requiredNumber,
    diasRechazo: requiredNumber,
});

export type _SchemaMotivoRechazo = z.infer<typeof schemaMotivoRechazo>;
