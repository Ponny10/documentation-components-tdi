import { nombrePersona } from 'utils/validations/nombrePersona';
import z from 'zod';

import { optionalNumber } from 'src/utils/constants';
import { REGEX_PATTERNS } from 'src/utils/validations/regexPatterns';
import { resolveEndpointVersion, type privados } from 'utils/apiEndpoints';

const optionalNssSearchRule = z
    .string()
    .optional()
    .refine((value) => !value || REGEX_PATTERNS.nss.regex.test(value), {
        message: 'Ingrese 10 caracteres numericos',
    });

const optionalAgregadoMedicoSearchRule = z
    .string()
    .optional()
    .refine((value) => !value || REGEX_PATTERNS.agregadoMedico.regex.test(value), {
        message: 'Formato: numero + M/F + ano + 2 letras',
    });

export const schemaBuscarPaciente = z.object({
    tipoPaciente: optionalNumber,
    nss: optionalNssSearchRule,
    agregadoMedico: optionalAgregadoMedicoSearchRule,
    idee: z.string().optional(),
    apellidoPaterno: nombrePersona.optional(),
    apellidoMaterno: nombrePersona.optional(),
    nombre: nombrePersona.optional(),
});

const esquemasBusquedaPaciente = {
    habitual: schemaBuscarPaciente,
    v1: schemaBuscarPaciente.omit({
        tipoPaciente: true,
        nss: true,
        agregadoMedico: true,
        idee: true,
    }),
} satisfies Record<'habitual' | keyof typeof privados.paciente.create, z.ZodObject>;

export const getSchemaBuscarPaciente = () =>
    esquemasBusquedaPaciente[resolveEndpointVersion('paciente', 'create') ?? 'habitual'];
