import z from 'zod';

import { optionalNumber, requiredNumber } from 'src/utils/constants';

export const schemaEnvioResultados = z.object({
    reglaInterpretacionesFk: requiredNumber,
    ordenEstudioFk: requiredNumber,
    resultado: z.string().nonempty({ error: 'Campo requerido' }),
    validado: z.boolean(),
    rechazado: z.boolean(),
    analitoFk: requiredNumber,
    equipoLISFk: requiredNumber,
    usuarioValidoFk: requiredNumber,
    comentarios: z.string().optional(),
    fechaValido: z.string().optional(),
    usuarioDesvalidaFk: optionalNumber,
    fechaDesvalida: z.string().optional(),
    usuarioAsistioFk: optionalNumber,
    fechaAsistio: z.string().optional(),
    usuarioTomaMuestraFk: optionalNumber,
});

export type _SchemaEnvioResultados = z.infer<typeof schemaEnvioResultados>;
