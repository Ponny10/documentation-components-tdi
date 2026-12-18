import z from 'zod';

import { optionalNumber, requiredNumber } from 'src/utils/constants';

export const schemaComponente = z.object({
    clave: z.string().nonempty({ error: 'Campo requerido' }),
    claveAlterna: z.string().optional(),
    descripcion: z.string().nonempty({ error: 'Campo requerido' }),
    diasConservacion: optionalNumber,
    volumenMinimo: optionalNumber,
    volumenMaximo: optionalNumber,
    volumenIdeal: optionalNumber,
    temperaturaMinima: optionalNumber,
    temperaturaMaxima: optionalNumber,
    pesoBolsaVacia: optionalNumber,
    densidad: optionalNumber,
    volumenUnidadMedidaFk: requiredNumber,
    temperaturaUnidadMedidaFk: requiredNumber,
    densidadUnidadMedidaFk: requiredNumber,
    pesoUnidadMedidaFk: requiredNumber,
    activo: z.boolean(),
    check: z.boolean(),
});

export type _SchemaComponente = z.infer<typeof schemaComponente>;
