import { nombrePersonaRequerido, nombrePersona } from 'utils/validations/nombrePersona';
import z from 'zod';

import {
    agregadoMedicoRule,
    getMayorEdad,
    nssRule,
    requiredSelect,
    requiredText,
} from 'utils/constants';
import { REGEX_PATTERNS } from 'src/utils/validations/regexPatterns';

export const schemaPredonadorBase = z
    .object({
        /* REGISTRO IMSS */
        tipoDerechoHabienteFk: requiredSelect(),
        nss: nssRule,
        agregadoMedico: agregadoMedicoRule,
        idee: requiredText(),
        /* NO DERECHO HABIENTE */
        procedenciaFk: requiredSelect().nullable().optional(),
        convenioFk: requiredSelect().nullable().optional(),
        observaciones: z.string().nullable().optional(),
        /* PREDONADOR */
        apPaterno: nombrePersonaRequerido(),
        apMaterno: nombrePersona.nullable().optional(),
        nombre: nombrePersonaRequerido(),
        fechaNacimiento: z
            .date({
                error: (issue) =>
                    issue.input === undefined ? 'Campo requerido' : 'Campo requerido',
            })
            .refine((fecha) => fecha <= getMayorEdad(), {
                error: 'Debe tener al menos 18 años',
            }),
        edad: z.string().nullable().optional(),
        sexoFk: requiredSelect(),
        curp: z
            .string({ error: 'Campo requerido' })
            .regex(REGEX_PATTERNS.curp.regex, REGEX_PATTERNS.curp.message),
        grupoSanguineoFk: requiredSelect().nullable().optional(),
        grupoRhfk: requiredSelect().nullable().optional(),
        /* LUGAR DE NACIMIENTO */
        paisNacimientoFk: requiredSelect(),
        estadoNacimientoFk: requiredSelect(),
        municipioNacimientoFk: requiredSelect().nullable().optional(),
        localidadNacimientoFk: requiredSelect().nullable().optional(),
        /* LUGAR RESIDENCIAL ACTUAL */
        paisFk: requiredSelect(),
        estadoFk: requiredSelect(),
        municipioFk: requiredSelect().nullable().optional(),
        localidadFk: requiredSelect().nullable().optional(),
        calle: requiredText(),
        numExt: requiredText(),
        numInt: z.string().nullable().optional(),
        colonia: requiredText(),
        codigoPostal: requiredText(),
        /* LUGAR DE RESIDENCIA HACE 5 ANOS */
        pais5añosFk: requiredSelect(),
        estado5añosFk: requiredSelect(),
        municipio5añosFk: requiredSelect().nullable().optional(),
        localidad5añosFk: requiredSelect().nullable().optional(),
        /* INFORMACION ADICIONAL */
        documentoFk: requiredSelect().nullable().optional(),
        identificacion: z.string().nullable().optional(),
        estadoCivilFk: requiredSelect(),
        escolaridadFk: requiredSelect(),
        ocupacionFk: requiredSelect(),
        religionFk: requiredSelect(),
        email: z.email('Ingrese un correo valido').or(z.literal('')).nullable().optional(),
        telefono: z.string().nullable().optional(),
        celular: z.string().nullable().optional(),
        nombreReferencia: requiredText(),
        telefonoReferencia: requiredText(),
        empresa: z.string().nullable().optional(),
        domicilioEmpresa: z.string().nullable().optional(),
        telefonoEmpresa: z.string().nullable().optional(),
        unidadMedicaFk: requiredSelect().nullable().optional(),
        donadorId: z.number().nullable().optional(),
    });

export const schemaPredonador = schemaPredonadorBase.superRefine((data, ctx) => {
    if (data.tipoDerechoHabienteFk === 1 || data.tipoDerechoHabienteFk === 2) {
        if (!data.nss) {
            ctx.addIssue({
                code: 'custom',
                message: 'Campo requerido',
                path: ['nss'],
            });
        }

        if (!data.agregadoMedico) {
            ctx.addIssue({
                code: 'custom',
                message: 'Campo requerido',
                path: ['agregadoMedico'],
            });
        }
    }

    if (data.tipoDerechoHabienteFk === 3) {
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

        if (!data.observaciones || data.observaciones.trim() === '') {
            ctx.addIssue({
                code: 'custom',
                message: 'Campo requerido',
                path: ['observaciones'],
            });
        }
    }
});
