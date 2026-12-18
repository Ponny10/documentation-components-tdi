import z from 'zod';

import { optionalNumber, requiredNumber } from 'src/utils/constants';

export const schemaAnalito = z.object({
    activo: z.boolean().optional(),
    cantidadDecimal: optionalNumber,
    clave: z.string().nonempty({ error: 'Campo requerido' }),
    claveCPIM: z.string().optional(),
    claveLOINC: z.string().optional(),
    descripcion: z.string().nonempty({ error: 'Campo requerido' }),
    estudioFk: requiredNumber,
    grupoResultadoReferenciasFk: optionalNumber,
    noVersion: optionalNumber,
    tipoDatoFk: requiredNumber,
    tipoProcesamientoFk: requiredNumber,
    unidadMedidaFk: requiredNumber,
});

export type _SchemaAnalito = z.infer<typeof schemaAnalito>;
