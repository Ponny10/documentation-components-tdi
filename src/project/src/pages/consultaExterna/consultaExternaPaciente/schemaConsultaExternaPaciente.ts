import z from 'zod';

import { optionalText, requiredText } from 'src/utils/constants';

export const schemaConsultaExternaPaciente = z.object({
    agregadoMedico: optionalText,
    apMaterno: optionalText,
    apPaterno: requiredText(),
    celular: optionalText,
    clave: requiredText(),
    comentarios: optionalText,
    curp: optionalText,
    email: optionalText,
    fechaNacimiento: requiredText(),
    grupoRh: optionalText,
    grupoSanguineo: optionalText,
    nombre: requiredText(),
    nss: optionalText,
    registradoCsi: z.boolean().optional(),
    sexo: optionalText,
    telefono: optionalText,
    tipoDerechoHabiente: optionalText,
});

export type _SchemaConsultaExternaPaciente = z.infer<typeof schemaConsultaExternaPaciente>;
