import z from 'zod';

import { optionalNumber, requiredNumber } from 'src/utils/constants';

export const schemaOrden = z
    .object({
        cama: z.string().optional(),
        cita: z.boolean().optional(),
        consultorio: z.string().optional(),
        diagnosticoFk: optionalNumber,
        diagnosticoProbable: z.string().optional(),
        enviada: z.boolean().optional(),
        esExterno: z.boolean().optional(),
        fechaCita: z.date({ error: 'Seleccione una fecha' }),
        horaCita: requiredNumber,
        // TODO: Convertir idEstudios en array
        idEstudios: requiredNumber,
        lugarAtencionFk: requiredNumber,
        medicoFk: requiredNumber,
        pacienteFk: requiredNumber,
        recepcionFk: optionalNumber,
        tipoOrigenFk: requiredNumber,
        turnoFk: requiredNumber,
        unidadMedicaFk: requiredNumber,
        urgente: z.boolean({ error: '' }).optional(),
    })
    .superRefine((data, ctx) => {
        console.log(data);
        const vacio =
            data.diagnosticoProbable === undefined ||
            data.diagnosticoProbable === '' ||
            data.diagnosticoProbable === null;
        const fkVacio = data.diagnosticoFk === undefined || data.diagnosticoFk === null;

        if (vacio && fkVacio) {
            ctx.addIssue({
                path: ['diagnosticoFk'],
                message: 'Campo requerido',
                code: 'custom',
            });
        }

        if (
            data.enviada === true &&
            (data.recepcionFk === undefined || data.recepcionFk === null)
        ) {
            ctx.addIssue({
                path: ['recepcionFk'],
                message: 'Recepción requerida cuando la orden es enviada',
                code: 'custom',
            });
        }
    });

export type _SchemaOrden = z.infer<typeof schemaOrden>;
