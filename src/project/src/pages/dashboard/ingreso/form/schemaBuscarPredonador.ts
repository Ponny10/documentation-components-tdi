import { nombrePersona } from 'utils/validations/nombrePersona';
import z from 'zod';

import { REGEX_PATTERNS } from 'src/utils/validations/regexPatterns';
import { optionalNumber } from 'src/utils/constants';
import { resolveEndpointVersion, type privados } from 'utils/apiEndpoints';

const optionalNssSearchRule = z
    .string()
    .optional()
    .refine((value) => !value || REGEX_PATTERNS.nss.regex.test(value), {
        message: 'Ingrese 10 carácteres numéricos',
    });

const optionalAgregadoMedicoSearchRule = z
    .string()
    .optional()
    .refine((value) => !value || REGEX_PATTERNS.agregadoMedico.regex.test(value), {
        message: 'Formato: numero + M/F + ano + 2 letras',
    });

export const schemaBuscarPredonador = z.object({
    idCita: z.string().optional(),
    tipoDerechoHabiente: optionalNumber,
    nss: optionalNssSearchRule,
    agregadoMedico: optionalAgregadoMedicoSearchRule,
    idee: z.string().optional(),
    apellidoPaterno: nombrePersona.optional(),
    apellidoMaterno: nombrePersona.optional(),
    nombre: nombrePersona.optional(),
});

const esquemasBusquedaPredonador = {
    habitual: schemaBuscarPredonador,
    v1: schemaBuscarPredonador.omit({
        tipoDerechoHabiente: true,
        nss: true,
        agregadoMedico: true,
        idee: true,
    }),
} satisfies Record<'habitual' | keyof typeof privados.donador.create, z.ZodObject>;

export const getSchemaBuscarPredonador = () =>
    esquemasBusquedaPredonador[resolveEndpointVersion('donador', 'create') ?? 'habitual'];
