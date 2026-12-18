import { requiredNumber } from 'src/utils/constants';
import z from 'zod';

export const schemaEnvioOrdenes = z.object({
    clave: z.string().nonempty({ error: 'Campo requerido' }),
    unidadFk: requiredNumber,
});

export type _SchemaEnvioOrdenes = z.infer<typeof schemaEnvioOrdenes>;
