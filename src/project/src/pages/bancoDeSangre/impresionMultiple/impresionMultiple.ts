import { z } from 'zod';

export const impresionMultipleSchema = z
    .object({
        desde: z
            .string('Debe ingresar una bolsa de inicio')
            .nonempty('Debe ingresar una bolsa de inicio'),
        hasta: z
            .string('Debe ingresar una bolsa de fin')
            .nonempty('Debe ingresar una bolsa de fin'),
        componentes: z
            .array(z.string())
            .min(1, 'Debe seleccionar al menos un componente')
            .transform((arr) => arr.map(Number)),
    })
    .superRefine((data, ctx) => {
        if (Number(data.desde) && Number(data.hasta) && Number(data.desde) > Number(data.hasta)) {
            ctx.addIssue({
                code: 'custom',
                message: 'El id "hasta" no puede ser menor que "desde"',
                path: ['hasta'],
            });
        }
    });

export type ImpresionMultipleForm = z.input<typeof impresionMultipleSchema>;

export type ImpresionMultipleBody = z.output<typeof impresionMultipleSchema>;
