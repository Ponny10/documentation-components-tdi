import { nombrePersonaRequerido } from 'utils/validations/nombrePersona';
import z from 'zod';

import { requiredNumber } from 'src/utils/constants';

export const schemaCuentaAcceso = z.object({
    activo: z.boolean(),
    vigencia: z.boolean(),
    apMaterno: nombrePersonaRequerido('El segundo apellido es obligatorio'),
    apPaterno: nombrePersonaRequerido('El primer apellido es obligatorio'),
    cedulaProfesional: z
        .string()
        .min(7, 'Mínimo de 7 dígitos')
        .max(8, 'Máximo de 8 dígitos')
        .regex(/^\d+$/, 'Solo dígitos'),
    clave: z.string().nonempty('La clave es obligatorio'),
    contraseña: z.string(),
    delegacional: z.boolean(),
    esExterno: z.boolean(),
    fechaFinalVigencia: z.string().nullable(),
    fechaInicialVigencia: z.string().nullable(),
    matricula: z.string().length(11, 'La longitud de la matrícula debe ser de 11 dígitos.'),
    nombre: nombrePersonaRequerido('El nombre es obligatorio'),
    perfilFk: requiredNumber,
    turnoFk: requiredNumber,
    unidadFk: requiredNumber,
});

export type _SchemaCuentaAcceso = z.infer<typeof schemaCuentaAcceso>;
