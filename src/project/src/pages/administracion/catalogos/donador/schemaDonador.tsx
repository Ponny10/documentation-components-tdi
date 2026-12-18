import { nombrePersonaRequerido, nombrePersona } from 'utils/validations/nombrePersona';
import z from 'zod';
import { format, isValid } from 'date-fns';

import { getMayorEdad, optionalNumber, requiredNumber } from 'src/utils/constants';
import { REGEX_PATTERNS } from 'src/utils/validations/regexPatterns';

const requiereDatosDeAfiliacion = (tipo: unknown) => tipo === 1 || tipo === '1';
const esNoDerechohabiente = (tipo: unknown) => tipo === 3 || tipo === '3';
const fechaDeFormulario = (value: unknown) =>
    value instanceof Date && isValid(value) ? format(value, 'yyyy-MM-dd') : value;

export const schemaDonadorBase = z
    .object({
        idee: z.string().nonempty({ error: 'Campo requerido' }).meta({ required: true }),
        nss: z.string().optional().meta({ requiredWhen: requiereDatosDeAfiliacion }),
        agregadoMedico: z.string().optional().meta({ requiredWhen: requiereDatosDeAfiliacion }),
        registroPatronal: z.string().optional(),
        curp: z.string().nonempty({ error: 'Campo requerido' }).meta({ required: true }),
        nombre: nombrePersonaRequerido().meta({ required: true }),
        apPaterno: nombrePersonaRequerido().meta({ required: true }),
        apMaterno: nombrePersona.optional(),
        tipoDerechoHabienteFk: optionalNumber,
        fechaNacimiento: z
            .preprocess(
                fechaDeFormulario,
                z
                    .iso.date({
                        error: ({ input }) =>
                            input == null || input === '' ? 'Campo requerido' : 'Fecha inválida',
                    })
                    .refine((fecha) => fecha <= format(getMayorEdad(), 'yyyy-MM-dd'), {
                        error: 'Debe tener al menos 18 años',
                    }),
            )
            .meta({ required: true }),
        fechaDefuncion: z.preprocess(
            (value) => (value == null || value === '' ? null : fechaDeFormulario(value)),
            z.iso.date({ error: 'Fecha inválida' }).nullable(),
        ),
        grupoSanguineoFk: optionalNumber,
        grupoRhfk: optionalNumber,
        identificacion: z.string().optional(),
        sexoFk: requiredNumber.meta({ required: true }),
        procedenciaFk: optionalNumber.meta({ visibleWhen: esNoDerechohabiente }),
        convenioFk: optionalNumber.meta({ visibleWhen: esNoDerechohabiente }),
        documentoFk: optionalNumber,
        escolaridadFk: optionalNumber,
        religionFk: optionalNumber,
        ocupacionFk: optionalNumber,
        estadoCivilFk: optionalNumber,
        unidadMedicaFk: optionalNumber,
        paisNacimientoFk: optionalNumber,
        estadoNacimientoFk: optionalNumber,
        municipioNacimientoFk: optionalNumber,
        localidadNacimientoFk: optionalNumber,
        pais5añosFk: optionalNumber,
        estado5añosFk: optionalNumber,
        municipio5añosFk: optionalNumber,
        localidad5añosFk: optionalNumber,
        paisFk: optionalNumber,
        estadoFk: optionalNumber,
        municipioFk: optionalNumber,
        localidadFk: optionalNumber,
        colonia: z.string().optional(),
        numExt: z.string().optional(),
        numInt: z.string().optional(),
        codigoPostal: z.string().optional(),
        calle: z.string().optional(),
        telefono: z.string().optional(),
        celular: z.string().optional(),
        email: z
            .union([z.literal(''), z.string().email({ error: 'Correo electrónico inválido' })])
            .optional(),
        telefonoReferencia: z.string().optional(),
        nombreReferencia: z.string().optional(),
        empresa: z.string().optional(),
        domicilioEmpresa: z.string().optional(),
        telefonoEmpresa: z.string().optional(),
        registroCsi: z.boolean(),
        tipoDonadorFk: optionalNumber,
        observaciones: z.string().optional(),
    });

export const schemaDonador = schemaDonadorBase
    .extend({
        tipoDerechoHabienteFk: requiredNumber.meta({ required: true }),
        observaciones: schemaDonadorBase.shape.observaciones.meta({
            visibleWhen: esNoDerechohabiente,
        }),
    })
    .superRefine((data, ctx) => {
        if (requiereDatosDeAfiliacion(data.tipoDerechoHabienteFk)) {
            if (!data.nss) {
                ctx.addIssue({
                    code: 'custom',
                    message: 'Campo requerido',
                    path: ['nss'],
                });
            } else if (!REGEX_PATTERNS.nss.regex.test(data.nss)) {
                ctx.addIssue({
                    code: 'custom',
                    message: 'Ingrese 10 caracteres numéricos',
                    path: ['nss'],
                });
            }

            if (!data.agregadoMedico) {
                ctx.addIssue({
                    code: 'custom',
                    message: 'Campo requerido',
                    path: ['agregadoMedico'],
                });
            } else if (!REGEX_PATTERNS.agregadoMedico.regex.test(data.agregadoMedico)) {
                ctx.addIssue({
                    code: 'custom',
                    message: 'Formato: número + M/F + año + 2 letras',
                    path: ['agregadoMedico'],
                });
            }
        }
    });

export type _SchemaDonador = z.infer<typeof schemaDonador>;
