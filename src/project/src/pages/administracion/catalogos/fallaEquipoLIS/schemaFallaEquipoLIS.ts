import { z } from 'zod';
import { requiredNumber } from 'utils/constants';

export const schemaFallaEquipoLIS = z.object({
    descripcion: z.string().trim().min(1, 'Escribe la descripción de la falla'),
    equipoLISFk: requiredNumber,
});
