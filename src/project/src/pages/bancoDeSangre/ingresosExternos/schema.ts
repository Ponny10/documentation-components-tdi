import { nombrePersonaRequerido, nombrePersona } from 'utils/validations/nombrePersona';
import z from 'zod';

import { getMayorEdad, optionalNumber, requiredSelect } from 'src/utils/constants';
import { resolveEndpointVersion, type privados } from 'utils/apiEndpoints';

const requiredPositiveNumber = z.preprocess(
    (value) => (typeof value === 'string' && value.trim() !== '' ? Number(value) : value),
    z.number({ error: 'Campo requerido' }).positive({ error: 'Debe ser mayor que 0' }),
);

export const ingresoExternoSchema = z.object({
    unidad: z.string({ error: 'Campo requerido' }).trim(),
    nombreEnvia: z.string({ error: 'Campo requerido' }).trim(),
    unidadMedicaOrigenFk: requiredSelect('Seleccione una opción').meta({ required: true }),
    comentarios: z.string({ error: 'Campo requerido' }).trim(),
    nombre: nombrePersonaRequerido().meta({ required: true }),
    primerApellido: nombrePersonaRequerido().meta({ required: true }),
    segundoApellido: nombrePersona.optional(),
    tipoExtraccionFk: requiredSelect('Seleccione una opción').meta({ required: true }),
    tipoDonacionFk: requiredSelect('Seleccione una opción').meta({ required: true }),
    grupoSanguineoFk: requiredSelect('Seleccione una opción').meta({ required: true }),
    grupoRhFk: requiredSelect('Seleccione una opción').meta({ required: true }),
    sexoFk: requiredSelect('Seleccione una opción').meta({ required: true }),
    anticoagulanteFk: requiredSelect('Seleccione una opción').meta({ required: true }),
    fechaNacimiento: z
        .date({ error: 'Campo requerido' })
        .refine((fecha) => fecha <= getMayorEdad(), {
            error: 'Debe tener al menos 18 años',
        })
        .meta({ required: true }),
    hematocrito: requiredPositiveNumber.meta({ required: true }),
    hemoglobina: requiredPositiveNumber.meta({ required: true }),
    leucocitos: requiredPositiveNumber.meta({ required: true }),
    plaquetas: requiredPositiveNumber.meta({ required: true }),
    idee: z.string({ error: 'Campo requerido' }),
    pacienteFk: optionalNumber,
    fechaExtraccion: z.date({ error: 'Campo requerido' }).meta({ required: true }),
});

export const ingresoExternoDetalleModalSchema = ingresoExternoSchema.pick({
    nombreEnvia: true,
    unidadMedicaOrigenFk: true,
    comentarios: true,
});

const esquemasIngresoExternoManual = {
    habitual: ingresoExternoSchema,
    v1: ingresoExternoSchema.omit({ idee: true }),
} satisfies Record<'habitual' | keyof typeof privados.ingresoExternoManual.batch, z.ZodObject>;

export const getIngresoExternoManualSchema = () =>
    esquemasIngresoExternoManual[resolveEndpointVersion('ingresoExternoManual', 'batch') ?? 'habitual'];

export type _IngresoExternoSchema = z.infer<typeof ingresoExternoSchema>;
export type _IngresoExternoDetalleModalSchema = z.infer<typeof ingresoExternoDetalleModalSchema>;
