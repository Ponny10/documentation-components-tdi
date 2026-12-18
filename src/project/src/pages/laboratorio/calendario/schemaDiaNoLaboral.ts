import z from 'zod';

import { requiredNumber } from 'src/utils/constants';

export const schemaDiasNoLaborales = z
    .object({
        tipoDiaFk: requiredNumber,
        descripcion: z.coerce.string().nonempty({ error: 'Campo requerido' }),
        fechaInicio: z.coerce.date(),
        fechaFin: z.coerce.date(),
        maxDonadores: z.coerce.number().optional(),
        turnoFk: requiredNumber,
    })
    .superRefine((data, ctx) => {
        if (data.tipoDiaFk === 3) {
            if (data.maxDonadores == null || data.maxDonadores <= 0) {
                ctx.addIssue({
                    path: ['maxDonadores'],
                    message: 'Número de días no laborales',
                    code: 'custom',
                });
            }
        }
    });

export type DiasNoLaboralesFormInput = z.input<typeof schemaDiasNoLaborales>;

export type DiasNoLaboralesFormOutput = z.output<typeof schemaDiasNoLaborales>;

export type _SchemaDiasNoLaborales = z.infer<typeof schemaDiasNoLaborales>;
