import { nombrePersonaRequerido } from 'utils/validations/nombrePersona';
import z from 'zod';

import { REGEX_PATTERNS } from 'src/utils/validations/regexPatterns';
import { requiredSelect } from 'src/utils/constants';

const optionalNssRule = z
    .string()
    .refine((value) => !value || REGEX_PATTERNS.nss.regex.test(value), {
        message: REGEX_PATTERNS.nss.message,
    })
    .nullable()
    .optional();

const optionalAgregadoMedicoRule = z
    .string()
    .nullable()
    .optional()
    .refine((value) => !value || REGEX_PATTERNS.agregadoMedico.regex.test(value), {
        message: REGEX_PATTERNS.agregadoMedico.message,
    });

export const schemaPacienteBase = z
    .object({
        tipoDerechoHabienteFk: requiredSelect(),
        nss: optionalNssRule,
        agregadoMedico: optionalAgregadoMedicoRule,
        idee: z.string().nullable().optional(),
        /* NO DERECHOHABIENTE */
        procedenciaFk: requiredSelect().nullable().optional(),
        convenioFk: requiredSelect().nullable().optional(),
        /* PACIENTE */
        apPaterno: nombrePersonaRequerido(),
        apMaterno: nombrePersonaRequerido(),
        nombre: nombrePersonaRequerido(),
        fechaNacimiento: z.preprocess(
            (value) => (value === null || value === '' ? undefined : value),
            z.coerce.date({ error: 'Campo requerido' }),
        ), // renombrado
        edad: z.string().nullable().optional(), // renombrado
        sexoFk: requiredSelect(), // renombrado
        curp: z
            .string({ error: 'Campo requerido' })
            .regex(REGEX_PATTERNS.curp.regex, REGEX_PATTERNS.curp.message), // renombrado
        celular: z.string().nullable().optional(),
        paisFk: z.number('Seleccione un país').nullable().optional(), // renombrado
        estadoFk: z.number('Seleccione un estado').nullable().optional(), // renombrado
        municipioFk: z.number('Seleccione un municipio').nullable().optional(), // renombrado
        localidad: z.string().nullable().optional(), // renombrado
        calle: z.string().nullable().optional(), // renombrado
        numExt: z.string().nullable().optional(), // renombrado
        numInt: z.string().nullable().optional(), // renombrado
        colonia: z.string().nullable().optional(), // renombrado
        codigoPostal: z.string().nullable().optional(), // renombrado
        especialidad: z.string().nullable().optional(), // renombrado
        /* unidadMedica: z.preprocess(
        (val) => (val === '' ? undefined : Number(val)),
        z.number({ error: 'Seleccione una opción' }).nullable().optional(),
    ), */
        cama: z.string().nullable().optional(), // renombrado
        comentarios: z.string().nullable().optional(), // renombrado
        /* SIGNOS VITALES */
        fechaCita: z.date().optional(), // renombrado
        horarioCita: z.date().optional(), // renombrado
        interconsulta: z.boolean().optional(), // renombrado
        asistio: z.string().nullable().optional(), // renombrado
        pacienteId: z.number().nullable().optional(),
    });

export const schemaPaciente = schemaPacienteBase.superRefine((data, ctx) => {
    if (Number(data.tipoDerechoHabienteFk) !== 3) return;

    if (!data.procedenciaFk) {
        ctx.addIssue({
            code: 'custom',
            message: 'Campo requerido',
            path: ['procedenciaFk'],
        });
    }

    if (!data.convenioFk) {
        ctx.addIssue({
            code: 'custom',
            message: 'Campo requerido',
            path: ['convenioFk'],
        });
    }
});
