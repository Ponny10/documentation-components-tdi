import { nombrePersonaRequerido, nombrePersona } from 'utils/validations/nombrePersona';
import z from 'zod';

import { optionalNumber, requiredNumber } from 'src/utils/constants';
import { REGEX_PATTERNS } from 'src/utils/validations/regexPatterns';

const requiereDatosDeAfiliacion = (tipo: unknown) => tipo === 1 || tipo === '1';
const esNoDerechohabiente = (tipo: unknown) => tipo === 3 || tipo === '3';

export const schemaPacienteBase = z
    .object({
        clave: z.string().optional(),
        idee: z.string().nonempty({ error: 'Campo requerido' }).meta({ required: true }),
        nss: z.string().optional().meta({ requiredWhen: requiereDatosDeAfiliacion }),
        agregadoMedico: z.string().optional().meta({ requiredWhen: requiereDatosDeAfiliacion }),
        registroPatronal: z.string().optional(),
        curp: z
            .string()
            .nonempty({ error: 'Campo requerido' })
            .length(18, 'El CURP debe tener una longitud de 18 caracteres')
            .meta({ required: true }),
        nombre: nombrePersonaRequerido().meta({ required: true }),
        apPaterno: nombrePersonaRequerido().meta({ required: true }),
        apMaterno: nombrePersona.optional(),
        tipoDerechoHabienteFk: optionalNumber,
        fechaNacimiento: z.string().nonempty({ error: 'Campo requerido' }).meta({ required: true }),
        fechaDefuncion: z.string().nullable(),
        sexoFk: requiredNumber.meta({ required: true }),
        procedenciaFk: optionalNumber.meta({ visibleWhen: esNoDerechohabiente }),
        convenioFk: optionalNumber.meta({ visibleWhen: esNoDerechohabiente }),
        ocupacionFk: optionalNumber,
        estadoCivilFk: optionalNumber,
        unidadMedicaFk: optionalNumber,
        especialidadFk: optionalNumber,
        diagnosticoFk: optionalNumber,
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
        calle: z.string().optional(),
        numExt: z.string().optional(),
        numInt: z.string().optional(),
        codigoPostal: z.string().optional(),
        telefono: z.string().optional(),
        celular: z.string().optional(),
        email: z
            .union([z.literal(''), z.string().email({ error: 'Correo electrónico inválido' })])
            .optional(),
        registradoCsi: z.boolean(),
        grupoSanguineoFk: optionalNumber,
        grupoRhFk: optionalNumber,
        cama: z.string().optional(),
        comentarios: z.string().optional(),
    });

const validarAfiliacionPaciente = (
    data: Pick<z.output<typeof schemaPacienteBase>, 'tipoDerechoHabienteFk' | 'nss' | 'agregadoMedico'>,
    ctx: z.RefinementCtx,
) => {
    if (!requiereDatosDeAfiliacion(data.tipoDerechoHabienteFk)) return;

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
};

export const schemaPaciente = schemaPacienteBase.superRefine(validarAfiliacionPaciente);

export type _SchemaPaciente = z.infer<typeof schemaPaciente>;
