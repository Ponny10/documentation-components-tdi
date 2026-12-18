import { nombrePersonaRequerido, nombrePersona } from 'utils/validations/nombrePersona';
import z from 'zod';

import { optionalNumber, requiredNumber } from 'src/utils/constants';

export const schemaMedico = z.object({
    matricula: z.string().nonempty({ message: 'Campo requerido' }),
    cedula: z.string().nonempty({ message: 'Campo requerido' }),
    nombre: nombrePersonaRequerido(),
    apPaterno: nombrePersonaRequerido(),
    apMaterno: nombrePersona.optional(),
    especialidadFk: requiredNumber,
    puestoFk: optionalNumber,
});

export type _SchemaMedico = z.infer<typeof schemaMedico>;
