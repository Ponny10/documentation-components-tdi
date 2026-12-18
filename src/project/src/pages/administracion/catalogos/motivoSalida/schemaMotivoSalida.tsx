import z from 'zod';

import { optionalNumber } from 'src/utils/constants';

export const schemaMotivoSalida = z
    .object({
        clave: z.string().nonempty({ error: 'Campo requerido' }),
        descripcion: z.string().nonempty({ error: 'Campo requerido' }),
        rechazarIngreso: z.boolean().optional(),
        motivoRechazoFk: optionalNumber,
    })
    .superRefine((data, ctx) => {
        if (data.rechazarIngreso) {
            if (!data.motivoRechazoFk) {
                ctx.addIssue({
                    path: ['motivoRechazoFk'],
                    message: 'Seleccione una opción',
                    code: 'custom',
                });
            }
        }
    });

export type _SchemaMotivoSalida = z.infer<typeof schemaMotivoSalida>;
